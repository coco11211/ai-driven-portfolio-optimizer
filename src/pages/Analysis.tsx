import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, AlertCircle, Target } from 'lucide-react'
import { portfolioApi } from '../services/api'
import type { Portfolio, PortfolioAnalysis } from '../types'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'

const Analysis = () => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null)
  const [analysis, setAnalysis] = useState<PortfolioAnalysis | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadPortfolios()
  }, [])

  const loadPortfolios = async () => {
    try {
      const data = await portfolioApi.getAllPortfolios()
      setPortfolios(data)
      if (data.length > 0) {
        handleSelectPortfolio(data[0])
      }
    } catch (error) {
      console.error('Error loading portfolios:', error)
    }
  }

  const handleSelectPortfolio = async (portfolio: Portfolio) => {
    setSelectedPortfolio(portfolio)
    setLoading(true)

    try {
      const result = await portfolioApi.analyze(portfolio)
      setAnalysis(result)
    } catch (error) {
      console.error('Error analyzing portfolio:', error)
      alert('Error analyzing portfolio. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

  const pieData = selectedPortfolio
    ? selectedPortfolio.assets.map((asset) => ({
        name: asset.symbol,
        value: asset.allocation,
      }))
    : []

  const assetValuesData = analysis
    ? Object.entries(analysis.asset_values).map(([symbol, value]) => ({
        symbol,
        value,
      }))
    : []

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <BarChart3 className="w-10 h-10 text-blue-500" />
          Portfolio Analysis
        </h1>
        <p className="text-slate-400">
          Detailed risk and performance analysis of your portfolios
        </p>
      </div>

      {portfolios.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <AlertCircle className="w-16 h-16 text-slate-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Portfolios Found</h2>
          <p className="text-slate-400">Create a portfolio to see analysis</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Portfolio Selector */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 sticky top-8">
              <h2 className="text-xl font-bold text-white mb-4">
                Select Portfolio
              </h2>
              <div className="space-y-2">
                {portfolios.map((portfolio) => (
                  <button
                    key={portfolio.id}
                    onClick={() => handleSelectPortfolio(portfolio)}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedPortfolio?.id === portfolio.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    <div className="font-medium mb-1">{portfolio.name}</div>
                    <div className="text-sm opacity-75">
                      ${portfolio.initial_investment.toLocaleString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Analysis Results */}
          <div className="lg:col-span-2 space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="spinner"></div>
              </div>
            ) : analysis ? (
              <>
                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                    <div className="text-slate-400 text-sm mb-1">
                      Current Value
                    </div>
                    <div className="text-2xl font-bold text-white">
                      ${analysis.current_value.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                    <div className="text-slate-400 text-sm mb-1">Total Return</div>
                    <div
                      className={`text-2xl font-bold ${
                        analysis.total_return_pct >= 0
                          ? 'text-green-500'
                          : 'text-red-500'
                      }`}
                    >
                      {analysis.total_return_pct >= 0 ? '+' : ''}
                      {analysis.total_return_pct.toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                    <div className="text-slate-400 text-sm mb-1">Sharpe Ratio</div>
                    <div className="text-2xl font-bold text-blue-500">
                      {analysis.metrics.sharpe_ratio.toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                    <div className="text-slate-400 text-sm mb-1">
                      Diversification
                    </div>
                    <div className="text-2xl font-bold text-purple-500">
                      {analysis.diversification_score.toFixed(0)}%
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Allocation Pie Chart */}
                  <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">
                      Asset Allocation
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Asset Values Bar Chart */}
                  <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4">
                      Asset Values
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={assetValuesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                        <XAxis dataKey="symbol" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1e293b',
                            border: '1px solid #475569',
                            borderRadius: '8px',
                          }}
                          formatter={(value: number) =>
                            `$${value.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}`
                          }
                        />
                        <Bar dataKey="value" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Risk Metrics */}
                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-orange-500" />
                    Risk Metrics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-slate-400 text-sm mb-2">
                        Expected Annual Return
                      </div>
                      <div className="text-xl font-bold text-green-500">
                        {(analysis.metrics.return * 100).toFixed(2)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-sm mb-2">
                        Annual Volatility (Risk)
                      </div>
                      <div className="text-xl font-bold text-orange-500">
                        {(analysis.metrics.volatility * 100).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    AI Recommendations
                  </h3>
                  <div className="space-y-3">
                    {analysis.recommendations.map((rec, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg"
                      >
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <p className="text-slate-300 flex-1">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <BarChart3 className="w-16 h-16 text-slate-600 mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">
                  Select a Portfolio
                </h2>
                <p className="text-slate-400">
                  Choose a portfolio to view detailed analysis
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Analysis
