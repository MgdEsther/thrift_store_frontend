import React, { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { userAPI } from '../services/api'

const Users = () => {
  const { user, hasPermission } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  const [search, setSearch] = useState('')

  const fetchUsers = useCallback(async () => {
    if (!hasPermission('manage_users')) return
    
    setLoading(true)
    try {
      const response = await userAPI.getAll(page, 10, search)
      setUsers(response.data.users || [])
      setTotalPages(response.data.totalPages || 0)
      setTotalItems(response.data.totalItems || 0)
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }, [page, search, hasPermission])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return
    
    try {
      await userAPI.delete(id)
      fetchUsers()
      alert('User deleted successfully')
    } catch (error) {
      alert('Failed to delete user')
    }
  }

  if (!hasPermission('manage_users')) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="bg-rose-50 border border-rose-100 text-rose-600 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🚫</span>
            <h2 className="font-bold text-lg">Access Denied</h2>
          </div>
          <p>Only administrators can access user management.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1">Manage system accounts and permissions</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={fetchUsers}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-sm"
          >
            <span>🔄</span> Refresh
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white shadow-xl shadow-slate-200/50">
        <div className="relative">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Search Users</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(0)
              }}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-700"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500 font-medium">Fetching users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-bold text-slate-900">No users found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search terms</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Info</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 shadow-inner">
                            {u.firstName?.charAt(0)}{u.lastName?.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900">{u.firstName} {u.lastName}</div>
                            <div className="text-xs text-slate-400 font-mono">ID: {u.id?.substring(0, 8)}...</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="text-sm">
                          <div className="text-slate-700 font-medium">{u.email}</div>
                          <div className="text-slate-400">{u.phone || 'No phone'}</div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full border ${
                          u.role === 'ADMIN' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                          u.role === 'SELLER' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                          'bg-emerald-50 text-emerald-600 border-emerald-100'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleDelete(u.id)}
                            className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all"
                            title="Delete User"
                            disabled={u.email === user.email}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-5 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-sm text-slate-500">
                Showing <span className="font-bold text-slate-900">{users.length}</span> of <span className="font-bold text-slate-900">{totalItems}</span> users
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(prev => Math.max(0, prev - 1))}
                  disabled={page === 0}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm"
                >
                  Previous
                </button>
                
                <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${
                        page === i 
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage(prev => prev + 1)}
                  disabled={page >= totalPages - 1}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Users