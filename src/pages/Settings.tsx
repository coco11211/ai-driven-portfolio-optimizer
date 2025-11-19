import { Settings as SettingsIcon, Info, Database, Bell } from 'lucide-react'

const Settings = () => {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <SettingsIcon className="w-10 h-10 text-slate-500" />
          Settings
        </h1>
        <p className="text-slate-400">
          Configure your AI Portfolio Optimizer preferences
        </p>
      </div>

      <div className="max-w-4xl space-y-6">
        {/* General Settings */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-500" />
            General
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Risk Free Rate</div>
                <div className="text-slate-400 text-sm">
                  Default risk-free rate for calculations (%)
                </div>
              </div>
              <input
                type="number"
                defaultValue={2.0}
                step={0.1}
                className="w-24 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Default Period</div>
                <div className="text-slate-400 text-sm">
                  Default historical data period for analysis
                </div>
              </div>
              <select className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500">
                <option value="1y">1 Year</option>
                <option value="2y">2 Years</option>
                <option value="5y">5 Years</option>
                <option value="10y">10 Years</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Settings */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-green-500" />
            Data Management
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Cache Duration</div>
                <div className="text-slate-400 text-sm">
                  How long to cache stock data (minutes)
                </div>
              </div>
              <input
                type="number"
                defaultValue={15}
                className="w-24 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
              Clear All Cache
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-yellow-500" />
            Notifications
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-white font-medium">
                  Portfolio Performance Alerts
                </div>
                <div className="text-slate-400 text-sm">
                  Get notified of significant portfolio changes
                </div>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-white font-medium">Rebalancing Suggestions</div>
                <div className="text-slate-400 text-sm">
                  Receive AI-powered rebalancing recommendations
                </div>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-blue-600 bg-slate-700 border-slate-600 rounded focus:ring-blue-500"
              />
            </label>
          </div>
        </div>

        {/* About */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4">About</h2>
          <div className="space-y-2 text-slate-300">
            <p>
              <strong>AI Portfolio Optimizer</strong> - Version 1.0.0
            </p>
            <p className="text-slate-400">
              An AI-driven portfolio optimization tool using Modern Portfolio
              Theory to help you make better investment decisions.
            </p>
            <p className="text-slate-400 text-sm mt-4">
              © 2024 AI Portfolio Optimizer. All rights reserved.
            </p>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
