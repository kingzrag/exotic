import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const optionApi = {
  create: (data: any) => api.post('/options', data),
  getAll: () => api.get('/options'),
  getById: (id: string) => api.get(`/options/${id}`),
  delete: (id: string) => api.delete(`/options/${id}`),
};

export const pricingApi = {
  price: (data: any) => api.post('/pricing/value', data),
  getHistory: (optionId: string) => api.get(`/pricing/history/${optionId}`),
};

export const greeksApi = {
  calculate: (pricingId: string) => api.get(`/greeks/${pricingId}`),
  sensitivity: (data: any) => api.post('/greeks/sensitivity', data),
};

export const simulationApi = {
  monteCarlo: (data: any) => api.post('/simulation/monte-carlo', data),
  paths: (optionId: string, numPaths: number) => 
    api.get(`/simulation/paths/${optionId}?num_paths=${numPaths}`),
};
