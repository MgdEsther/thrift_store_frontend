import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Sidebar from './Sidebar'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
  const { user, logout, hasPermission } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Show different sidebar based on role
  const getSidebarItems = () => {
    if (!user) return []
    
    const baseItems = [
      { path: '/products', label: 'Products', icon: '📦', permission: 'view_products' }
    ]

    if (user.role === 'USER') {
      baseItems.push({ path: '/cart', label: 'My Cart', icon: '🛒', permission: 'view_products' })
      baseItems.push({ path: '/orders', label: 'My Orders', icon: '📋', permission: 'view_products' })
    }
    
    if (hasPermission('manage_products')) {
      baseItems.push({ path: '/add-product', label: 'Add Product', icon: '➕', permission: 'add_products' })
      baseItems.push({ path: '/categories', label: 'Categories', icon: '🏷️', permission: 'manage_products' })
      baseItems.push({ path: '/orders', label: 'All Orders', icon: '📋', permission: 'manage_products' })
    }
    
    if (hasPermission('view_dashboard')) {
      baseItems.unshift({ path: '/dashboard', label: 'Dashboard', icon: '📊', permission: 'view_dashboard' })
    }
    
    if (hasPermission('manage_users')) {
      baseItems.push({ path: '/users', label: 'Users', icon: '👥', permission: 'manage_users' })
      baseItems.push({ path: '/analytics', label: 'Analytics', icon: '📈', permission: 'manage_users' })
      baseItems.push({ path: '/messages', label: 'Messages', icon: '💬', permission: 'manage_users' })
      baseItems.push({ path: '/settings', label: 'Settings', icon: '⚙️', permission: 'manage_users' })
    }
    
    baseItems.push({ path: '/profile', label: 'Profile', icon: '👤', permission: null })
    
    return baseItems.filter(item => !item.permission || hasPermission(item.permission))
  }

  if (!user) {
    return <Outlet />
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar items={getSidebarItems()} />
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <Header user={user} onLogout={handleLogout} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto animate-fade-in-up">
            <Outlet />
          </div>
        </main>
        
        <Footer />
      </div>
    </div>
  )
}

export default Layout