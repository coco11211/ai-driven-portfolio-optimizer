export interface Asset {
  symbol: string
  allocation: number
  shares?: number
}

export interface Portfolio {
  id?: number
  name: string
  assets: Asset[]
  initial_investment: number
  created_at?: string
  updated_at?: string
}

export interface OptimizationRequest {
  symbols: string[]
  risk_tolerance: 'conservative' | 'moderate' | 'aggressive'
  target_return?: number
}

export interface PortfolioMetrics {
  return: number
  volatility: number
  sharpe_ratio: number
}

export interface OptimizationResult {
  optimal_weights: { [symbol: string]: number }
  metrics: PortfolioMetrics
  efficient_frontier: { return: number; volatility: number }[]
  risk_tolerance: string
}

export interface PortfolioAnalysis {
  metrics: PortfolioMetrics
  current_value: number
  initial_investment: number
  total_return: number
  total_return_pct: number
  diversification_score: number
  asset_values: { [symbol: string]: number }
  recommendations: string[]
}

export interface StockInfo {
  symbol: string
  name: string
  sector: string
  industry: string
  current_price: number
  previous_close: number
  open: number
  day_high: number
  day_low: number
  volume: number
  market_cap: number
  pe_ratio: number
  dividend_yield: number
  beta: number
  '52_week_high': number
  '52_week_low': number
  avg_volume: number
  description: string
}

export interface StockHistory {
  symbol: string
  history: {
    date: string
    open: number
    high: number
    low: number
    close: number
    volume: number
  }[]
}
