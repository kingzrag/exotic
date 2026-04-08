-- Create database
CREATE DATABASE exotic_derivatives;

\c exotic_derivatives;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Exotic options table
CREATE TABLE exotic_options (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    option_type VARCHAR(50) NOT NULL CHECK (option_type IN ('barrier', 'asian', 'basket', 'lookback', 'rainbow')),
    subtype VARCHAR(50),
    underlying_assets JSONB NOT NULL,
    strike_price NUMERIC(18, 6),
    barrier_level NUMERIC(18, 6),
    maturity_date TIMESTAMP NOT NULL,
    parameters JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pricing results table
CREATE TABLE pricing_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    option_id UUID REFERENCES exotic_options(id) ON DELETE CASCADE,
    pricing_method VARCHAR(50) NOT NULL CHECK (pricing_method IN ('monte_carlo', 'finite_difference', 'analytical')),
    option_value NUMERIC(18, 6) NOT NULL,
    standard_error NUMERIC(18, 6),
    num_simulations INTEGER,
    computation_time NUMERIC(10, 3),
    market_conditions JSONB,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Greeks table
CREATE TABLE greeks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pricing_id UUID REFERENCES pricing_results(id) ON DELETE CASCADE,
    delta NUMERIC(18, 6),
    gamma NUMERIC(18, 6),
    vega NUMERIC(18, 6),
    theta NUMERIC(18, 6),
    rho NUMERIC(18, 6),
    vanna NUMERIC(18, 6),
    volga NUMERIC(18, 6),
    charm NUMERIC(18, 6),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Risk metrics table
CREATE TABLE risk_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    portfolio_id UUID,
    var_95 NUMERIC(18, 6),
    var_99 NUMERIC(18, 6),
    expected_shortfall NUMERIC(18, 6),
    stress_scenarios JSONB,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_options_type ON exotic_options(option_type);
CREATE INDEX idx_pricing_option ON pricing_results(option_id);
CREATE INDEX idx_pricing_timestamp ON pricing_results(timestamp);
CREATE INDEX idx_greeks_pricing ON greeks(pricing_id);
