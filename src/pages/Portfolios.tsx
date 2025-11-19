import { useEffect, useState } from 'react'
import { Briefcase, Plus, Trash2, Edit, Save, X } from 'lucide-react'
import { portfolioApi } from '../services/api'
import type { Portfolio, Asset } from '../types'

const Portfolios = () => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    initial_investment: 0,
    assets: [] as Asset[],
  })
  const [newAsset, setNewAsset] = useState({ symbol: '', allocation: 0, shares: 0 })

  useEffect(() => {
    loadPortfolios()
  }, [])

  const loadPortfolios = async () => {
    try {
      setLoading(true)
      const data = await portfolioApi.getAllPortfolios()
      setPortfolios(data)
    } catch (error) {
      console.error('Error loading portfolios:', error)
    } finally {
      setLoading(false)
    }
  }

  const addAsset = () => {
    if (newAsset.symbol && newAsset.allocation > 0) {
      setFormData({
        ...formData,
        assets: [...formData.assets, { ...newAsset }],
      })
      setNewAsset({ symbol: '', allocation: 0, shares: 0 })
    }
  }

  const removeAsset = (index: number) => {
    setFormData({
      ...formData,
      assets: formData.assets.filter((_, i) => i !== index),
    })
  }

  const savePortfolio = async () => {
    if (!formData.name || formData.assets.length === 0) {
      alert('Please fill in all required fields')
      return
    }

    try {
      await portfolioApi.savePortfolio(formData as Portfolio)
      setShowForm(false)
      setFormData({ name: '', initial_investment: 0, assets: [] })
      loadPortfolios()
    } catch (error) {
      console.error('Error saving portfolio:', error)
      alert('Error saving portfolio')
    }
  }

  const deletePortfolio = async (id: number) => {
    if (confirm('Are you sure you want to delete this portfolio?')) {
      try {
        await portfolioApi.deletePortfolio(id)
        loadPortfolios()
      } catch (error) {
        console.error('Error deleting portfolio:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Portfolios</h1>
          <p className="text-slate-400">Manage your investment portfolios</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Portfolio
        </button>
      </div>

      {/* Create Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Create Portfolio</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Portfolio Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  placeholder="e.g., Growth Portfolio"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Initial Investment ($)
                </label>
                <input
                  type="number"
                  value={formData.initial_investment}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      initial_investment: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  placeholder="10000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Assets
                </label>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <input
                    type="text"
                    value={newAsset.symbol}
                    onChange={(e) =>
                      setNewAsset({
                        ...newAsset,
                        symbol: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="Symbol"
                    className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                  <input
                    type="number"
                    value={newAsset.allocation}
                    onChange={(e) =>
                      setNewAsset({
                        ...newAsset,
                        allocation: parseFloat(e.target.value) || 0,
                      })
                    }
                    placeholder="Allocation %"
                    className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={addAsset}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {formData.assets.map((asset, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
                    >
                      <div>
                        <span className="text-white font-medium">
                          {asset.symbol}
                        </span>
                        <span className="text-slate-400 ml-2">
                          {asset.allocation}%
                        </span>
                      </div>
                      <button
                        onClick={() => removeAsset(index)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={savePortfolio}
                  className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save Portfolio
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portfolios List */}
      {portfolios.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Briefcase className="w-16 h-16 text-slate-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Portfolios</h2>
          <p className="text-slate-400 mb-6">
            Create your first portfolio to get started
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => (
            <div
              key={portfolio.id}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {portfolio.name}
                  </h3>
                  <p className="text-sm text-slate-400">
                    ${portfolio.initial_investment.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => deletePortfolio(portfolio.id!)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-sm text-slate-400 mb-2">Assets:</div>
                {portfolio.assets.map((asset, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 bg-slate-700/50 rounded"
                  >
                    <span className="text-white text-sm">{asset.symbol}</span>
                    <span className="text-slate-400 text-sm">
                      {asset.allocation}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Portfolios
