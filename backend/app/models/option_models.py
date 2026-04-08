from sqlalchemy import Column, String, Float, Integer, DateTime, JSON, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database import Base

class ExoticOption(Base):
    __tablename__ = "exotic_options"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    option_type = Column(String(50), nullable=False)
    subtype = Column(String(50))
    underlying_assets = Column(JSON, nullable=False)
    strike_price = Column(Float)
    barrier_level = Column(Float)
    maturity_date = Column(DateTime, nullable=False)
    parameters = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    pricing_results = relationship("PricingResult", back_populates="option")

class PricingResult(Base):
    __tablename__ = "pricing_results"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    option_id = Column(UUID(as_uuid=True), ForeignKey("exotic_options.id"))
    pricing_method = Column(String(50), nullable=False)
    option_value = Column(Float, nullable=False)
    standard_error = Column(Float)
    num_simulations = Column(Integer)
    computation_time = Column(Float)
    market_conditions = Column(JSON)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    option = relationship("ExoticOption", back_populates="pricing_results")
    greeks = relationship("Greeks", back_populates="pricing_result", uselist=False)

class Greeks(Base):
    __tablename__ = "greeks"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    pricing_id = Column(UUID(as_uuid=True), ForeignKey("pricing_results.id"))
    delta = Column(Float)
    gamma = Column(Float)
    vega = Column(Float)
    theta = Column(Float)
    rho = Column(Float)
    vanna = Column(Float)
    volga = Column(Float)
    charm = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    pricing_result = relationship("PricingResult", back_populates="greeks")
