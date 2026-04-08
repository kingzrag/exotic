from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from uuid import UUID

class BarrierOptionCreate(BaseModel):
    option_type: str = Field(..., pattern="^(call|put)$")
    barrier_type: str = Field(..., pattern="^(up-in|up-out|down-in|down-out)$")
    spot: float = Field(..., gt=0)
    strike: float = Field(..., gt=0)
    barrier: float = Field(..., gt=0)
    volatility: float = Field(..., gt=0, lt=2)
    risk_free_rate: float = Field(..., ge=-0.1, le=0.5)
    dividend_yield: float = Field(default=0, ge=0)
    maturity: float = Field(..., gt=0)
    rebate: float = Field(default=0, ge=0)

class AsianOptionCreate(BaseModel):
    option_type: str = Field(..., pattern="^(call|put)$")
    averaging_type: str = Field(..., pattern="^(arithmetic|geometric)$")
    spot: float = Field(..., gt=0)
    strike: float = Field(..., gt=0)
    volatility: float = Field(..., gt=0, lt=2)
    risk_free_rate: float = Field(..., ge=-0.1, le=0.5)
    dividend_yield: float = Field(default=0, ge=0)
    maturity: float = Field(..., gt=0)
    averaging_period: int = Field(..., gt=0)

class BasketOptionCreate(BaseModel):
    option_type: str = Field(..., pattern="^(call|put)$")
    spots: List[float] = Field(..., min_items=2, max_items=10)
    weights: List[float] = Field(..., min_items=2, max_items=10)
    strike: float = Field(..., gt=0)
    volatilities: List[float]
    correlation_matrix: List[List[float]]
    risk_free_rate: float = Field(..., ge=-0.1, le=0.5)
    dividend_yields: List[float]
    maturity: float = Field(..., gt=0)

class PricingRequest(BaseModel):
    option_id: UUID
    pricing_method: str = Field(..., pattern="^(monte_carlo|finite_difference|analytical)$")
    num_simulations: Optional[int] = Field(default=100000, ge=1000, le=10000000)
    num_time_steps: Optional[int] = Field(default=252, ge=10, le=1000)
    use_antithetic: bool = Field(default=True)
    use_control_variate: bool = Field(default=False)

class PricingResponse(BaseModel):
    option_id: UUID
    pricing_id: UUID
    method: str
    value: float
    std_error: Optional[float]
    confidence_interval: Optional[tuple]
    computation_time: float
    
class GreeksResponse(BaseModel):
    pricing_id: UUID
    delta: float
    gamma: float
    vega: float
    theta: float
    rho: float
    vanna: Optional[float]
    volga: Optional[float]
    charm: Optional[float]
