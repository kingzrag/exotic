import numpy as np
from typing import Dict, Callable
from app.pricing.monte_carlo import MonteCarloEngine

class GreeksCalculator:
    """
    Calculate Greeks using finite difference method
    Supports both standard and exotic Greeks
    """
    
    def __init__(self, pricing_engine: MonteCarloEngine):
        self.engine = pricing_engine
    
    def calculate_all_greeks(self, pricing_func: Callable, 
                            base_params: Dict,
                            spot_bump: float = 0.01,
                            vol_bump: float = 0.01,
                            time_bump: float = 1/365) -> Dict:
        """
        Calculate all Greeks using finite difference
        """
        
        base_value = pricing_func(**base_params)["value"]
        
        params_up = base_params.copy()
        params_up['S0'] = base_params['S0'] * (1 + spot_bump)
        value_up = pricing_func(**params_up)["value"]
        
        params_down = base_params.copy()
        params_down['S0'] = base_params['S0'] * (1 - spot_bump)
        value_down = pricing_func(**params_down)["value"]
        
        delta = (value_up - value_down) / (2 * base_params['S0'] * spot_bump)
        
        gamma = (value_up - 2 * base_value + value_down) / (base_params['S0'] * spot_bump)**2
        
        params_vol_up = base_params.copy()
        params_vol_up['sigma'] = base_params['sigma'] * (1 + vol_bump)
        value_vol_up = pricing_func(**params_vol_up)["value"]
        
        params_vol_down = base_params.copy()
        params_vol_down['sigma'] = base_params['sigma'] * (1 - vol_bump)
        value_vol_down = pricing_func(**params_vol_down)["value"]
        
        vega = (value_vol_up - value_vol_down) / (2 * base_params['sigma'] * vol_bump)
        
        params_theta = base_params.copy()
        params_theta['T'] = base_params['T'] - time_bump
        value_theta = pricing_func(**params_theta)["value"]
        
        theta = (value_theta - base_value) / time_bump
        
        params_rho_up = base_params.copy()
        params_rho_up['r'] = base_params['r'] + 0.0001
        value_rho_up = pricing_func(**params_rho_up)["value"]
        
        rho = (value_rho_up - base_value) / 0.0001
        
        params_spot_vol = base_params.copy()
        params_spot_vol['S0'] = base_params['S0'] * (1 + spot_bump)
        params_spot_vol['sigma'] = base_params['sigma'] * (1 + vol_bump)
        value_spot_vol = pricing_func(**params_spot_vol)["value"]
        
        vanna = (value_spot_vol - value_up - value_vol_up + base_value) / \
                (base_params['S0'] * spot_bump * base_params['sigma'] * vol_bump)
        
        volga = (value_vol_up - 2 * base_value + value_vol_down) / \
                (base_params['sigma'] * vol_bump)**2
        
        params_spot_time = base_params.copy()
        params_spot_time['S0'] = base_params['S0'] * (1 + spot_bump)
        params_spot_time['T'] = base_params['T'] - time_bump
        value_spot_time = pricing_func(**params_spot_time)["value"]
        
        charm = (value_spot_time - value_theta - value_up + base_value) / \
                (base_params['S0'] * spot_bump * time_bump)
        
        return {
            "delta": float(delta),
            "gamma": float(gamma),
            "vega": float(vega),
            "theta": float(theta),
            "rho": float(rho),
            "vanna": float(vanna),
            "volga": float(volga),
            "charm": float(charm)
        }
