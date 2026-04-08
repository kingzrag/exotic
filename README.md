# Exotic Derivatives Laboratory

Advanced derivatives pricing platform for barrier, Asian, basket, lookback, and rainbow options.

## Features

- 🎯 5 Exotic Option Types (Barrier, Asian, Basket, Lookback, Rainbow)
- 📊 Monte Carlo & Finite Difference Pricing
- 📈 Full Greeks Calculation (including exotic Greeks)
- 🎨 Interactive Visualizations
- ⚡ High-Performance Computing with Numba
- 🔒 Secure & Scalable Architecture

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Run with Docker
```bash
# Clone repository
git clone <repository-url>
cd exotic-derivatives-lab

# Start all services
docker-compose up -d

# Access:
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Local Development

#### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Architecture

```
Frontend (React + TypeScript)
    ↓
FastAPI Backend
    ↓
PostgreSQL Database
```

## API Endpoints

- `POST /api/v1/options` - Create option
- `POST /api/v1/pricing/value` - Price option
- `GET /api/v1/greeks/{pricing_id}` - Get Greeks
- `POST /api/v1/simulation/monte-carlo` - Run simulation

## Testing

```bash
cd backend
pytest tests/ -v
```

## Performance

- 100,000 Monte Carlo paths: <1 second
- Pricing accuracy: >99% vs analytical
- Greeks accuracy: >95%

## License

Private and Confidential - Zetheta Algorithms
