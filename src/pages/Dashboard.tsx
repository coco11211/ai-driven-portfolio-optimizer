import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  Activity,
  ArrowRight,
  Briefcase,
} from 'lucide-react'
import { portfolioApi } from '../services/api'
import type { Portfolio, PortfolioAnalysis } from '../types'

const Dashboard = () => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [analysis, setAnalysis] = useState<PortfolioAnalysis | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const data = await portfolioApi.getAllPortfolios()
      setPortfolios(data)

      // Analyze first portfolio if exists
      if (data.length > 0) {
        const result = await portfolioApi.analyze(data[0])
        setAnalysis(result)
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="spinner"></div>
      </div>
    )
  }

  const stats = analysis
    ? [
        {
          label: 'Total Value',
          value: `$${analysis.current_value.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
          change: analysis.total_return_pct,
          icon: DollarSign,
          color: 'blue',
        },
        {
          label: 'Total Return',
          value: `${analysis.total_return_pct.toFixed(2)}%`,
          change: analysis.total_return_pct,
          icon: analysis.total_return_pct >= 0 ? TrendingUp : TrendingDown,
          color: analysis.total_return_pct >= 0 ? 'green' : 'red',
        },
        {
          label: 'Sharpe Ratio',
          value: analysis.metrics.sharpe_ratio.toFixed(2),
          change: null,
          icon: Activity,
          color: 'purple',
        },
        {
          label: 'Diversification',
          value: `${analysis.diversification_score.toFixed(0)}%`,
          change: null,
          icon: PieChart,
          color: 'orange',
        },
      ]
    : []

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">
          Welcome to your AI-driven portfolio optimizer
        </p>
      </div>

      {portfolios.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <Briefcase className="w-16 h-16 text-slate-600" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            No Portfolios Yet
          </h2>
          <p className="text-slate-400 mb-6 text-center max-w-md">
            Create your first portfolio or use the optimizer to find the best
            asset allocation for your investment goals.
          </p>
          <div className="flex gap-4">
            <Link
              to="/portfolios"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Create Portfolio
            </Link>
            <Link
              to="/optimizer"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
            >
              Run Optimizer
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className="bg-slate-800 rounded-xl p-6 border border-slate-700 card-hover"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-400 text-sm font-medium">
                      {stat.label}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${stat.color}-500/10`}
                    >
                      <Icon className={`w-5 h-5 text-${stat.color}-500`} />
                    </div>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-2xl font-bold text-white">
                      {stat.value}
                    </span>
                    {stat.change !== null && (
                      <span
                        className={`text-sm font-medium ${
                          stat.change >= 0 ? 'text-green-500' : 'text-red-500'
                        }`}
                      >
                        {stat.change >= 0 ? '+' : ''}
                        {stat.change.toFixed(2)}%
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Recommendations */}
          {analysis && analysis.recommendations.length > 0 && (
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-6 h-6 text-blue-500" />
                AI Recommendations
              </h2>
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
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/optimizer"
              className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white group hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-8 h-8" />
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-bold mb-2">Optimize Portfolio</h3>
              <p className="text-blue-100 text-sm">
                Use AI to find the optimal asset allocation
              </p>
            </Link>

            <Link
              to="/analysis"
              className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white group hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <Activity className="w-8 h-8" />
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-bold mb-2">Analyze Portfolio</h3>
              <p className="text-purple-100 text-sm">
                Get detailed risk and performance analysis
              </p>
            </Link>

            <Link
              to="/portfolios"
              className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white group hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <PieChart className="w-8 h-8" />
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-bold mb-2">Manage Portfolios</h3>
              <p className="text-green-100 text-sm">
                View and edit your saved portfolios
              </p>
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

export default Dashboard
