import { useState } from 'react'
import { Sparkles, Plus, X, Loader2, TrendingUp } from 'lucide-react'
import { portfolioApi } from '../services/api'
import type { OptimizationResult } from '../types'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Legend,
} from 'recharts'

const Optimizer = () => {
  const [symbols, setSymbols] = useState<string[]>(['AAPL', 'MSFT', 'GOOGL'])
  const [newSymbol, setNewSymbol] = useState('')
  const [riskTolerance, setRiskTolerance] = useState<
    'conservative' | 'moderate' | 'aggressive'
  >('moderate')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<OptimizationResult | null>(null)

  const addSymbol = () => {
    if (newSymbol && !symbols.includes(newSymbol.toUpperCase())) {
      setSymbols([...symbols, newSymbol.toUpperCase()])
      setNewSymbol('')
    }
  }

  const removeSymbol = (symbol: string) => {
    setSymbols(symbols.filter((s) => s !== symbol))
  }

  const runOptimization = async () => {
    if (symbols.length < 2) {
      alert('Please add at least 2 symbols')
      return
    }

    try {
      setLoading(true)
      const optimizationResult = await portfolioApi.optimize({
        symbols,
        risk_tolerance: riskTolerance,
      })
      setResult(optimizationResult)
    } catch (error) {
      console.error('Optimization error:', error)
      alert('Error running optimization. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Sparkles className="w-10 h-10 text-yellow-500" />
          AI Portfolio Optimizer
        </h1>
        <p className="text-slate-400">
          Find the optimal asset allocation using Modern Portfolio Theory
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Configuration Panel */}
        <div className="space-y-6">
          {/* Symbols */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Assets</h2>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newSymbol}
                onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && addSymbol()}
                placeholder="Enter symbol (e.g., AAPL)"
                className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={addSymbol}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add
              </button>
            </div>

            <div className="space-y-2">
              {symbols.map((symbol) => (
                <div
                  key={symbol}
                  className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
                >
                  <span className="text-white font-medium">{symbol}</span>
                  <button
                    onClick={() => removeSymbol(symbol)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Tolerance */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">Risk Tolerance</h2>

            <div className="space-y-3">
              {[
                {
                  value: 'conservative',
                  label: 'Conservative',
                  desc: 'Lower risk, stable returns',
                },
                {
                  value: 'moderate',
                  label: 'Moderate',
                  desc: 'Balanced risk and return',
                },
                {
                  value: 'aggressive',
                  label: 'Aggressive',
                  desc: 'Higher risk, higher potential returns',
                },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    riskTolerance === option.value
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-600 hover:border-slate-500'
                  }`}
                >
                  <input
                    type="radio"
                    name="risk"
                    value={option.value}
                    checked={riskTolerance === option.value}
                    onChange={(e) =>
                      setRiskTolerance(
                        e.target.value as 'conservative' | 'moderate' | 'aggressive'
                      )
                    }
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">{option.label}</div>
                      <div className="text-slate-400 text-sm">{option.desc}</div>
                    </div>
                    {riskTolerance === option.value && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Optimize Button */}
          <button
            onClick={runOptimization}
            disabled={loading || symbols.length < 2}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-600 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Optimizing...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Run Optimization
              </>
            )}
          </button>
        </div>

        {/* Results Panel */}
        <div className="space-y-6">
          {result ? (
            <>
              {/* Metrics */}
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h2 className="text-xl font-bold text-white mb-4">
                  Optimal Portfolio
                </h2>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-slate-700/50 rounded-lg p-4">
                    <div className="text-slate-400 text-sm mb-1">Return</div>
                    <div className="text-2xl font-bold text-green-500">
                      {(result.metrics.return * 100).toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4">
                    <div className="text-slate-400 text-sm mb-1">Risk</div>
                    <div className="text-2xl font-bold text-orange-500">
                      {(result.metrics.volatility * 100).toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-4">
                    <div className="text-slate-400 text-sm mb-1">Sharpe</div>
                    <div className="text-2xl font-bold text-blue-500">
                      {result.metrics.sharpe_ratio.toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Allocations */}
                <div className="space-y-3">
                  {Object.entries(result.optimal_weights)
                    .sort(([, a], [, b]) => b - a)
                    .map(([symbol, weight]) => (
                      <div key={symbol}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-medium">{symbol}</span>
                          <span className="text-slate-400">
                            {(weight * 100).toFixed(2)}%
                          </span>
                        </div>
                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                            style={{ width: `${weight * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Efficient Frontier */}
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h2 className="text-xl font-bold text-white mb-4">
                  Efficient Frontier
                </h2>

                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis
                      dataKey="volatility"
                      name="Risk"
                      stroke="#94a3b8"
                      tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                    />
                    <YAxis
                      dataKey="return"
                      name="Return"
                      stroke="#94a3b8"
                      tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: '1px solid #475569',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => `${(value * 100).toFixed(2)}%`}
                    />
                    <Scatter
                      name="Efficient Frontier"
                      data={result.efficient_frontier}
                      fill="#3b82f6"
                    />
                    <Scatter
                      name="Optimal Portfolio"
                      data={[
                        {
                          volatility: result.metrics.volatility,
                          return: result.metrics.return,
                        },
                      ]}
                      fill="#10b981"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <div className="bg-slate-800 rounded-xl p-12 border border-slate-700 flex flex-col items-center justify-center text-center">
              <TrendingUp className="w-16 h-16 text-slate-600 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Ready to Optimize
              </h3>
              <p className="text-slate-400">
                Configure your assets and risk tolerance, then click "Run
                Optimization" to get started.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Optimizer
