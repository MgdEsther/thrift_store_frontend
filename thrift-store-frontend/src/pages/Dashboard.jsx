import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { dashboardAPI } from '../services/api'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    totalOrders: 0,
    totalSpent: 0
  })
  const [loading, setLoading] = useState(true)

  const fetchDashboardData = useCallback(async () => {
    if (!user) return
    setLoading(true)
    try {
      const response = await dashboardAPI.getStats(user.role, user.id)
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium">Loading your dashboard...</p>
      </div>
    )
  }

  const StatCard = ({ title, value, icon, color, trend }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
          {trend && (
            <p className={`text-xs font-bold mt-2 flex items-center gap-1 ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              <span className="text-sm">{trend > 0 ? '↗' : '↘'}</span>
              {Math.abs(trend)}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden border border-white/5">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-300 mb-4 backdrop-blur-md border border-white/10">
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
            System Online
          </div>
          <h1 className="text-4xl font-bold mb-3 tracking-tight">Welcome back, {user?.firstName}! 👋</h1>
          <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
            {user?.role === 'ADMIN' ? "The thrift store ecosystem is performing well today. Here's your global overview." :
             user?.role === 'SELLER' ? "Your shop is growing! You have new orders waiting for your attention." :
             "Ready to find some unique treasures? Check out what's new in the store."}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/products" className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg shadow-white/5">
              Browse Products
            </Link>
            {user?.role === 'SELLER' && (
              <Link to="/add-product" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20">
                + Add Product
              </Link>
            )}
            {user?.role === 'USER' && (
              <Link to="/orders" className="bg-white/10 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-all backdrop-blur-md border border-white/10">
                My Orders
              </Link>
            )}
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-1/2 -ml-40 -mb-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {user?.role === 'ADMIN' && (
          <>
            <StatCard 
              title="Global Revenue" 
              value={`RWF ${stats.totalRevenue?.toLocaleString() || 0}`} 
              icon="💰" 
              color="bg-emerald-500 text-emerald-600"
              trend={12.5}
            />
            <StatCard 
              title="Active Users" 
              value={stats.totalUsers || 0} 
              icon="👥" 
              color="bg-indigo-500 text-indigo-600"
              trend={8.2}
            />
            <StatCard 
              title="Total Products" 
              value={stats.totalProducts || 0} 
              icon="📦" 
              color="bg-amber-500 text-amber-600"
              trend={-2.4}
            />
            <StatCard 
              title="Pending Orders" 
              value={stats.pendingOrders || 0} 
              icon="📋" 
              color="bg-rose-500 text-rose-600"
              trend={5.0}
            />
          </>
        )}
        
        {user?.role === 'SELLER' && (
          <>
            <StatCard 
              title="My Earnings" 
              value={`RWF ${stats.totalRevenue?.toLocaleString() || 0}`} 
              icon="💰" 
              color="bg-emerald-500 text-emerald-600"
              trend={15.3}
            />
            <StatCard 
              title="My Products" 
              value={stats.totalProducts || 0} 
              icon="📦" 
              color="bg-indigo-500 text-indigo-600"
              trend={4.1}
            />
            <StatCard 
              title="Pending Orders" 
              value={stats.pendingOrders || 0} 
              icon="📋" 
              color="bg-rose-500 text-rose-600"
            />
            <Link to="/add-product" className="bg-white p-6 rounded-2xl shadow-sm border border-dashed border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all flex flex-col items-center justify-center text-center group cursor-pointer">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                <span className="text-xl">➕</span>
              </div>
              <p className="font-bold text-slate-600 group-hover:text-indigo-600 text-sm">Add New Product</p>
            </Link>
          </>
        )}

        {user?.role === 'USER' && (
          <>
            <StatCard 
              title="Total Spent" 
              value={`RWF ${stats.totalSpent?.toLocaleString() || 0}`} 
              icon="💸" 
              color="bg-emerald-500 text-emerald-600"
            />
            <StatCard 
              title="My Orders" 
              value={stats.totalOrders || 0} 
              icon="📦" 
              color="bg-indigo-500 text-indigo-600"
            />
            <StatCard 
              title="Pending" 
              value={stats.pendingOrders || 0} 
              icon="⏳" 
              color="bg-amber-500 text-amber-600"
            />
            <Link to="/products" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all flex items-center justify-between group">
              <div>
                <h3 className="font-bold text-slate-900">New Arrivals</h3>
                <p className="text-xs text-slate-500">Check latest items</p>
              </div>
              <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                →
              </div>
            </Link>
          </>
        )}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Recent Activity</h3>
              <Link to="/orders" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-wider">View All</Link>
            </div>
            <div className="p-8">
              <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                <div className="flex items-start gap-4 relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center z-10 border-4 border-white">💰</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">System check complete</p>
                    <p className="text-xs text-slate-500 mt-1">Database connection is healthy and all services are running.</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">Just now</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 relative">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center z-10 border-4 border-white">👤</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Profile synchronized</p>
                    <p className="text-xs text-slate-500 mt-1">Your account details are up to date across all devices.</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">1 hour ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-slate-900 mb-6">Quick Navigation</h3>
            <div className="grid grid-cols-2 gap-4">
              <Link to="/products" className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-all text-center group">
                <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">📦</span>
                <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 uppercase tracking-tight">Products</span>
              </Link>
              <Link to="/orders" className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-all text-center group">
                <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">🛒</span>
                <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 uppercase tracking-tight">Orders</span>
              </Link>
              <Link to="/profile" className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-all text-center group">
                <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">👤</span>
                <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 uppercase tracking-tight">Profile</span>
              </Link>
              <Link to="/settings" className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-all text-center group">
                <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">⚙️</span>
                <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 uppercase tracking-tight">Settings</span>
              </Link>
            </div>
          </div>

          <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-200">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-3">Need Help? 💡</h3>
              <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                Check out our seller guide to learn how to optimize your product listings for better sales.
              </p>
              <button className="w-full bg-white text-indigo-600 py-3 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-all">
                Read Guide
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard