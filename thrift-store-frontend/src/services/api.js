import api from '../api/axios'

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  verify2FA: async (tempToken, code) => {
    const response = await api.post('/auth/verify-2fa', { tempToken, code })
    return response.data
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },
  
  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', null, { params: { email } })
    return response.data
  },
  
  resetPassword: async (email, code, newPassword) => {
    const response = await api.post('/auth/reset-password', { email, code, newPassword })
    return response.data
  },
  
  verifyEmail: async (email, code) => {
    const response = await api.post('/auth/verify-email', { email, code })
    return response.data
  }
}

export const productAPI = {
  getAll: async (page = 0, size = 10, search = '', category = '', minPrice = '', maxPrice = '', startsWith = false) => {
    const params = { page, size }
    if (search) params.search = search
    if (category && category !== 'all') params.category = category
    if (minPrice) params.minPrice = minPrice
    if (maxPrice) params.maxPrice = maxPrice
    if (startsWith) params.startsWith = startsWith
    
    const response = await api.get('/products', { params })
    return { data: response.data }
  },
  
  getById: async (id) => {
    const response = await api.get(`/products/${id}`)
    return { data: response.data }
  },
  
  create: async (productData) => {
    const response = await api.post('/products', productData)
    return { data: response.data }
  },
  
  update: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData)
    return { data: response.data }
  },
  
  delete: async (id) => {
    const response = await api.delete(`/products/${id}`)
    return { success: true }
  }
}

export const orderAPI = {
  create: async (orderData) => {
    const response = await api.post('/orders', orderData)
    return { data: response.data }
  },
  getAll: async () => {
    const response = await api.get('/orders')
    return { data: response.data }
  },
  getByUser: async (userId) => {
    const response = await api.get(`/orders/user/${userId}`)
    return { data: response.data }
  },
  getBySeller: async (sellerId) => {
    const response = await api.get(`/orders/seller/${sellerId}`)
    return { data: response.data }
  },
  updateStatus: async (id, status) => {
    const response = await api.put(`/orders/${id}/status?status=${status}`)
    return { data: response.data }
  },
}

export const dashboardAPI = {
  getStats: async (role, userId) => {
    const response = await api.get('/dashboard/stats', { params: { role, userId } })
    return { data: response.data }
  }
}

export const locationAPI = {
  getProvinces: async () => {
    const response = await api.get('/locations/provinces')
    return response.data
  },
  getDistricts: async (provinceCode) => {
    const response = await api.get(`/locations/districts/${provinceCode}`)
    return response.data
  },
  getByParent: async (parentId) => {
    const response = await api.get('/locations', { params: { parentId } })
    return response.data
  }
}

export const categoryAPI = {
  getAll: async () => {
    const response = await api.get('/categories')
    return { data: response.data }
  },
  create: async (data) => {
    const response = await api.post('/categories', data)
    return { data: response.data }
  },
  delete: async (id) => {
    const response = await api.delete(`/categories/${id}`)
    return { success: true }
  },
}

export const userAPI = {
  getAll: async (page = 0, size = 10, search = '') => {
    const params = { page, size }
    if (search) params.search = search
    const response = await api.get('/users', { params })
    return { data: response.data }
  },
  
  delete: async (id) => {
    const response = await api.delete(`/users/${id}`)
    return { success: true }
  }
}

export default api;