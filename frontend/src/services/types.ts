export interface BarrierOption {
  optionType: 'call' | 'put';
  barrierType: 'up-in' | 'up-out' | 'down-in' | 'down-out';
  spot: number;
  strike: number;
  barrier: number;
  volatility: number;
  riskFreeRate: number;
  dividendYield: number;
  maturity: number;
  rebate: number;
}

export interface AsianOption {
  optionType: 'call' | 'put';
  averagingType: 'arithmetic' | 'geometric';
  spot: number;
  strike: number;
  volatility: number;
  riskFreeRate: number;
  dividendYield: number;
  maturity: number;
  averagingPeriod: number;
}

export interface BasketOption {
  optionType: 'call' | 'put';
  spots: number[];
  weights: number[];
  strike: number;
  volatilities: number[];
  correlationMatrix: number[][];
  riskFreeRate: number;
  dividendYields: number[];
  maturity: number;
}

export interface PricingResult {
  optionId: string;
  pricingId: string;
  method: string;
  value: number;
  stdError?: number;
  confidenceInterval?: [number, number];
  computationTime: number;
}

export interface Greeks {
  pricingId: string;
  delta: number;
  gamma: number;
  vega: number;
  theta: number;
  rho: number;
  vanna?: number;
  volga?: number;
  charm?: number;
}
