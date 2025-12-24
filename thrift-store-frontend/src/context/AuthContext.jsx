import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    return await authService.login(email, password)
  }

  const verify2FA = async (tempToken, code) => {
    const result = await authService.verify2FA(tempToken, code)
    if (result.token) {
      localStorage.setItem('token', result.token)
      localStorage.setItem('user', JSON.stringify(result.user))
      setUser(result.user)
    }
    return result
  }

  const register = async (userData) => {
    return await authService.register(userData)
  }

  const verifyEmail = async (email, code) => {
    return await authService.verifyEmail(email, code)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    window.location.href = '/login'
  }

  const forgotPassword = async (email) => {
    return await authService.forgotPassword(email)
  }

  const resetPassword = async (email, code, newPassword) => {
    return await authService.resetPassword(email, code, newPassword)
  }

  const isAuthenticated = () => {
    return !!localStorage.getItem('token')
  }

  const hasRole = (requiredRole) => {
    if (!user) return false
    return user.role === requiredRole
  }

  const hasPermission = (permission) => {
    if (!user) return false
    
    // Role-based permissions
    const permissions = {
      ADMIN: ['manage_users', 'manage_products', 'view_dashboard', 'view_products', 'add_products'],
      SELLER: ['manage_products', 'view_products', 'add_products'],
      USER: ['view_products']
    }
    
    return permissions[user.role]?.includes(permission) || false
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      verify2FA,
      register,
      verifyEmail,
      logout,
      forgotPassword,
      resetPassword,
      isAuthenticated,
      hasRole,
      hasPermission
    }}>
      {children}
    </AuthContext.Provider>
  )
}