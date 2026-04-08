from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import options, pricing, greeks, simulation, risk
from app.database import engine, Base

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Exotic Derivatives Laboratory",
    description="Advanced derivatives pricing platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(options.router, prefix="/api/v1/options", tags=["options"])
app.include_router(pricing.router, prefix="/api/v1/pricing", tags=["pricing"])
app.include_router(greeks.router, prefix="/api/v1/greeks", tags=["greeks"])
app.include_router(simulation.router, prefix="/api/v1/simulation", tags=["simulation"])
app.include_router(risk.router, prefix="/api/v1/risk", tags=["risk"])

@app.get("/")
async def root():
    return {"message": "Exotic Derivatives Laboratory API", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
