import React, { useState } from 'react'

const Settings = () => {
  const [settings, setSettings] = useState({
    currency: 'RWF',
    taxRate: 18,
    shippingFee: 1500,
    maintenanceMode: false,
    allowRegistration: true,
    emailNotifications: true
  })

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">System Settings</h1>
        <p className="text-slate-500">Manage global configurations and system preferences</p>
      </div>

      {/* System Status Alert */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start gap-4">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
          <span className="text-xl">ℹ️</span>
        </div>
        <div>
          <h3 className="text-lg font-bold text-blue-900">System Status: Simulation Mode</h3>
          <p className="text-blue-700 text-sm mt-1">
            This application is running in a standalone browser environment. 
            External services like <strong>Email Sending (SMTP)</strong> and <strong>Payment Gateways</strong> are currently simulated.
            No real emails will be sent to users.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">General Configuration</h3>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Default Currency</label>
            <select 
              value={settings.currency}
              onChange={(e) => setSettings({...settings, currency: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="RWF">Rwandan Franc (RWF)</option>
              <option value="USD">US Dollar (USD)</option>
              <option value="EUR">Euro (EUR)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Tax Rate (%)</label>
            <input 
              type="number"
              value={settings.taxRate}
              onChange={(e) => setSettings({...settings, taxRate: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Standard Shipping Fee</label>
            <input 
              type="number"
              value={settings.shippingFee}
              onChange={(e) => setSettings({...settings, shippingFee: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">System Controls</h3>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Maintenance Mode</p>
              <p className="text-xs text-slate-500">Disable access for non-admin users</p>
            </div>
            <button 
              onClick={() => handleToggle('maintenanceMode')}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.maintenanceMode ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.maintenanceMode ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Allow Registration</p>
              <p className="text-xs text-slate-500">New users can create accounts</p>
            </div>
            <button 
              onClick={() => handleToggle('allowRegistration')}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.allowRegistration ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.allowRegistration ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Email Notifications</p>
              <p className="text-xs text-slate-500">Send simulated email alerts</p>
            </div>
            <button 
              onClick={() => handleToggle('emailNotifications')}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.emailNotifications ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${settings.emailNotifications ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
          Save Changes
        </button>
      </div>
    </div>
  )
}

export default Settings
