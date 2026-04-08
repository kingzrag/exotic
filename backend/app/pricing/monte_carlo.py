import numpy as np
from numba import jit
from typing import Dict, Tuple, Optional
import time

class MonteCarloEngine:
    """
    Advanced Monte Carlo pricing engine for exotic derivatives
    """
    
    def __init__(self, num_simulations: int = 100000, random_seed: Optional[int] = None):
        self.num_simulations = num_simulations
        self.random_seed = random_seed
        if random_seed:
            np.random.seed(random_seed)
    
    @staticmethod
    @jit(nopython=True)
    def generate_gbm_paths(S0: float, mu: float, sigma: float, T: float, 
                           num_steps: int, num_paths: int) -> np.ndarray:
        dt = T / num_steps
        paths = np.zeros((num_paths, num_steps + 1))
        paths[:, 0] = S0
        
        for t in range(1, num_steps + 1):
            Z = np.random.standard_normal(num_paths)
            paths[:, t] = paths[:, t-1] * np.exp((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * Z)
        
        return paths
    
    @staticmethod
    @jit(nopython=True)
    def brownian_bridge_barrier_check(S_start: float, S_end: float, barrier: float,
                                      mu: float, sigma: float, dt: float) -> bool:
        if S_start <= barrier <= S_end or S_end <= barrier <= S_start:
            return True
        
        m = np.log(S_start)
        n = np.log(S_end)
        b = np.log(barrier)
        
        if S_start < barrier and S_end < barrier:
            prob = np.exp(-2 * (b - m) * (b - n) / (sigma**2 * dt))
            return np.random.random() < prob
        
        return False
    
    def price_barrier_option(self, option_type: str, barrier_type: str,
                            S0: float, K: float, B: float, r: float, q: float,
                            sigma: float, T: float, rebate: float = 0) -> Dict:
        start_time = time.time()
        
        num_steps = max(int(252 * T), 100)
        dt = T / num_steps
        mu = r - q
        
        paths = self.generate_gbm_paths(S0, mu, sigma, T, num_steps, self.num_simulations)
        
        payoffs = np.zeros(self.num_simulations)
        
        for i in range(self.num_simulations):
            path = paths[i]
            barrier_crossed = False
            
            for t in range(num_steps):
                if self.brownian_bridge_barrier_check(path[t], path[t+1], B, mu, sigma, dt):
                    barrier_crossed = True
                    break
            
            S_T = path[-1]
            
            if barrier_type == "down-out":
                if not barrier_crossed:
                    payoffs[i] = max(S_T - K, 0) if option_type == "call" else max(K - S_T, 0)
                else:
                    payoffs[i] = rebate
                    
            elif barrier_type == "up-out":
                if not barrier_crossed:
                    payoffs[i] = max(S_T - K, 0) if option_type == "call" else max(K - S_T, 0)
                else:
                    payoffs[i] = rebate
                    
            elif barrier_type == "down-in":
                if barrier_crossed:
                    payoffs[i] = max(S_T - K, 0) if option_type == "call" else max(K - S_T, 0)
                else:
                    payoffs[i] = rebate
                    
            elif barrier_type == "up-in":
                if barrier_crossed:
                    payoffs[i] = max(S_T - K, 0) if option_type == "call" else max(K - S_T, 0)
                else:
                    payoffs[i] = rebate
        
        discounted_payoffs = np.exp(-r * T) * payoffs
        
        value = np.mean(discounted_payoffs)
        std_error = np.std(discounted_payoffs) / np.sqrt(self.num_simulations)
        confidence_interval = (
            value - 1.96 * std_error,
            value + 1.96 * std_error
        )
        
        computation_time = time.time() - start_time
        
        return {
            "value": float(value),
            "std_error": float(std_error),
            "confidence_interval": confidence_interval,
            "computation_time": computation_time,
            "num_simulations": self.num_simulations
        }
    
    def price_asian_option(self, option_type: str, averaging_type: str,
                          S0: float, K: float, r: float, q: float,
                          sigma: float, T: float, num_averaging_points: int) -> Dict:
        start_time = time.time()
        
        num_steps = num_averaging_points
        dt = T / num_steps
        mu = r - q
        
        paths = self.generate_gbm_paths(S0, mu, sigma, T, num_steps, self.num_simulations)
        
        if averaging_type == "arithmetic":
            averages = np.mean(paths, axis=1)
        else:
            averages = np.exp(np.mean(np.log(paths), axis=1))
        
        if option_type == "call":
            payoffs = np.maximum(averages - K, 0)
        else:
            payoffs = np.maximum(K - averages, 0)
        
        discounted_payoffs = np.exp(-r * T) * payoffs
        
        value = np.mean(discounted_payoffs)
        std_error = np.std(discounted_payoffs) / np.sqrt(self.num_simulations)
        confidence_interval = (value - 1.96 * std_error, value + 1.96 * std_error)
        
        return {
            "value": float(value),
            "std_error": float(std_error),
            "confidence_interval": confidence_interval,
            "computation_time": time.time() - start_time,
            "num_simulations": self.num_simulations
        }
    
    def price_basket_option(self, option_type: str, spots: List[float],
                           weights: List[float], K: float, r: float,
                           qs: List[float], sigmas: List[float],
                           corr_matrix: np.ndarray, T: float) -> Dict:
        start_time = time.time()
        
        n_assets = len(spots)
        num_steps = max(int(252 * T), 100)
        dt = T / num_steps
        
        L = np.linalg.cholesky(corr_matrix)
        
        paths = np.zeros((self.num_simulations, n_assets, num_steps + 1))
        for i in range(n_assets):
            paths[:, i, 0] = spots[i]
        
        for t in range(1, num_steps + 1):
            Z = np.random.standard_normal((self.num_simulations, n_assets))
            Z_corr = Z @ L.T
            
            for i in range(n_assets):
                mu = r - qs[i]
                paths[:, i, t] = paths[:, i, t-1] * np.exp(
                    (mu - 0.5 * sigmas[i]**2) * dt + sigmas[i] * np.sqrt(dt) * Z_corr[:, i]
                )
        
        basket_values = np.sum(paths[:, :, -1] * weights, axis=1)
        
        if option_type == "call":
            payoffs = np.maximum(basket_values - K, 0)
        else:
            payoffs = np.maximum(K - basket_values, 0)
        
        discounted_payoffs = np.exp(-r * T) * payoffs
        
        value = np.mean(discounted_payoffs)
        std_error = np.std(discounted_payoffs) / np.sqrt(self.num_simulations)
        
        return {
            "value": float(value),
            "std_error": float(std_error),
            "confidence_interval": (value - 1.96 * std_error, value + 1.96 * std_error),
            "computation_time": time.time() - start_time,
            "num_simulations": self.num_simulations
        }
    
    def price_lookback_option(self, option_type: str, lookback_type: str,
                             S0: float, K: Optional[float], r: float, q: float,
                             sigma: float, T: float) -> Dict:
        start_time = time.time()
        
        num_steps = max(int(252 * T), 100)
        mu = r - q
        
        paths = self.generate_gbm_paths(S0, mu, sigma, T, num_steps, self.num_simulations)
        
        if lookback_type == "fixed":
            if option_type == "call":
                maxima = np.max(paths, axis=1)
                payoffs = np.maximum(maxima - K, 0)
            else:
                minima = np.min(paths, axis=1)
                payoffs = np.maximum(K - minima, 0)
        else:
            if option_type == "call":
                minima = np.min(paths, axis=1)
                payoffs = paths[:, -1] - minima
            else:
                maxima = np.max(paths, axis=1)
                payoffs = maxima - paths[:, -1]
        
        discounted_payoffs = np.exp(-r * T) * payoffs
        
        value = np.mean(discounted_payoffs)
        std_error = np.std(discounted_payoffs) / np.sqrt(self.num_simulations)
        
        return {
            "value": float(value),
            "std_error": float(std_error),
            "confidence_interval": (value - 1.96 * std_error, value + 1.96 * std_error),
            "computation_time": time.time() - start_time,
            "num_simulations": self.num_simulations
        }
