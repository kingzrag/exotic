import pytest
from app.pricing.monte_carlo import MonteCarloEngine

def test_down_and_out_call():
    engine = MonteCarloEngine(num_simulations=100000, random_seed=42)
    
    result = engine.price_barrier_option(
        option_type="call",
        barrier_type="down-out",
        S0=100,
        K=100,
        B=90,
        r=0.05,
        q=0,
        sigma=0.2,
        T=1.0,
        rebate=0
    )
    
    assert 7 < result["value"] < 11
    assert result["std_error"] < 0.1
    assert result["computation_time"] < 5

def test_up_and_in_put():
    engine = MonteCarloEngine(num_simulations=50000, random_seed=42)
    
    result = engine.price_barrier_option(
        option_type="put",
        barrier_type="up-in",
        S0=100,
        K=100,
        B=110,
        r=0.05,
        q=0,
        sigma=0.25,
        T=0.5
    )
    
    assert result["value"] >= 0
    assert result["std_error"] is not None
