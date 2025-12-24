import { authAPI } from './api'

export const authService = {
  register: async (userData) => {
    try {
      const response = await authAPI.register(userData)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  },

  login: async (email, password) => {
    try {
      const response = await authAPI.login({ email, password })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  },

  verify2FA: async (tempToken, code) => {
    try {
      const response = await authAPI.verify2FA({ tempToken, code })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  },

  verifyEmail: async (email, code) => {
    try {
      const response = await authAPI.verifyEmail({ email, code })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  },

  forgotPassword: async (email) => {
    try {
      const response = await authAPI.forgotPassword(email)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  },

  resetPassword: async (email, code, newPassword) => {
    try {
      const response = await authAPI.resetPassword({ email, code, newPassword })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  },

  resendVerification: async (email) => {
    try {
      const response = await authAPI.resendVerification(email)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message
    }
  }
}