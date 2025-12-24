import React, { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { orderAPI } from '../services/api'

const Orders = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      let response
      if (user?.role === 'ADMIN') {
        response = await orderAPI.getAll()
      } else if (user?.role === 'SELLER') {
        response = await orderAPI.getBySeller(user.id)
      } else {
        response = await orderAPI.getByUser(user.id)
      }
      setOrders(response.data || [])
    } catch (error) {
      console.error('Error fetching orders:', error)
      setOrders([])
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    if (user) fetchOrders()
  }, [fetchOrders, user])

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus)
      fetchOrders()
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update status')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'DELIVERED': return 'bg-emerald-50 text-emerald-600 border-emerald-100'
      case 'SHIPPED': return 'bg-blue-50 text-blue-600 border-blue-100'
      case 'PROCESSING': return 'bg-indigo-50 text-indigo-600 border-indigo-100'
      case 'CANCELLED': return 'bg-rose-50 text-rose-600 border-rose-100'
      default: return 'bg-amber-50 text-amber-600 border-amber-100'
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Orders</h1>
          <p className="text-slate-500 mt-1">
            {user?.role === 'ADMIN' ? 'Manage all system orders' : 
             user?.role === 'SELLER' ? 'Manage orders for your products' : 
             'Track your purchase history'}
          </p>
        </div>
        
        <button 
          onClick={fetchOrders}
          className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-sm"
        >
          <span>🔄</span> Refresh
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500 font-medium">Fetching orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-xl font-bold text-slate-900">No orders found</h3>
            <p className="text-slate-500 mt-2">Orders will appear here once placed</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Order Info</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Total Amount</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div>
                        <div className="font-bold text-slate-900">#{order.id?.substring(0, 8).toUpperCase()}</div>
                        <div className="text-xs text-slate-400">
                          {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                            <span className="w-5 h-5 bg-slate-100 rounded flex items-center justify-center text-[10px] font-bold">{item.quantity}x</span>
                            <span className="truncate max-w-[150px]">{item.productName}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-900">
                        RWF {order.totalAmount?.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      {user?.role !== 'USER' && order.status !== 'DELIVERED' && order.status !== 'CANCELLED' && (
                        <select 
                          onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                          value={order.status}
                          className="text-xs font-bold bg-white border border-slate-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-500/20"
                        >
                          <option value="PENDING">Pending</option>
                          <option value="PROCESSING">Processing</option>
                          <option value="SHIPPED">Shipped</option>
                          <option value="DELIVERED">Delivered</option>
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                      )}
                      {user?.role === 'USER' && order.status === 'PENDING' && (
                        <button 
                          onClick={() => handleStatusUpdate(order.id, 'CANCELLED')}
                          className="text-xs font-bold text-rose-600 hover:text-rose-700"
                        >
                          Cancel Order
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
