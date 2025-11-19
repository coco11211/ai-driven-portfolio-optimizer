import axios from 'axios'
import type {
  Portfolio,
  OptimizationRequest,
  OptimizationResult,
  PortfolioAnalysis,
  StockInfo,
  StockHistory,
} from '../types'

const API_BASE_URL = 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const portfolioApi = {
  // Portfolio optimization
  async optimize(request: OptimizationRequest): Promise<OptimizationResult> {
    const response = await api.post('/api/optimize', request)
    return response.data
  },

  // Portfolio analysis
  async analyze(portfolio: Portfolio): Promise<PortfolioAnalysis> {
    const response = await api.post('/api/analyze', { portfolio })
    return response.data
  },

  // Portfolio CRUD
  async savePortfolio(portfolio: Portfolio): Promise<{ id: number; message: string }> {
    const response = await api.post('/api/portfolio/save', portfolio)
    return response.data
  },

  async getAllPortfolios(): Promise<Portfolio[]> {
    const response = await api.get('/api/portfolios')
    return response.data
  },

  async getPortfolio(id: number): Promise<Portfolio> {
    const response = await api.get(`/api/portfolio/${id}`)
    return response.data
  },

  async deletePortfolio(id: number): Promise<void> {
    await api.delete(`/api/portfolio/${id}`)
  },

  // Stock data
  async getStockInfo(symbol: string): Promise<StockInfo> {
    const response = await api.get(`/api/stock/${symbol}`)
    return response.data
  },

  async getStockHistory(symbol: string, period: string = '1y'): Promise<StockHistory> {
    const response = await api.get(`/api/stock/${symbol}/history`, {
      params: { period },
    })
    return response.data
  },

  // Backtesting
  async backtest(request: OptimizationRequest): Promise<any> {
    const response = await api.post('/api/backtest', request)
    return response.data
  },

  // Health check
  async healthCheck(): Promise<{ status: string }> {
    const response = await api.get('/health')
    return response.data
  },
}

export default api
