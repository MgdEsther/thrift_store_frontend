/**
 * Mock Database Service
 * Handles data persistence using localStorage to simulate a real backend.
 */

const DB_KEYS = {
  USERS: 'thrift_users',
  PRODUCTS: 'thrift_products',
  CATEGORIES: 'thrift_categories',
  ORDERS: 'thrift_orders',
  REVIEWS: 'thrift_reviews',
  CARTS: 'thrift_carts'
}

const DB_VERSION = '1.2' // Increment to force re-seed

// Seed Data
const SEED_DATA = {
  USERS: [
    { id: 1, email: 'eschtasamba5@gmail.com', password: 'est123', firstName: 'Admin', lastName: 'User', role: 'ADMIN', status: 'active' },
    { id: 2, email: 'alice@example.com', password: 'password123', firstName: 'Alice', lastName: 'Seller', role: 'SELLER', status: 'active' },
    { id: 3, email: 'john@example.com', password: 'password123', firstName: 'John', lastName: 'Buyer', role: 'USER', status: 'active' }
  ],
  // ... (rest of seed data same as before)
  CATEGORIES: [
    { id: 1, name: 'Clothing', count: 15 },
    { id: 2, name: 'Electronics', count: 8 },
    { id: 3, name: 'Books', count: 12 },
    { id: 4, name: 'Shoes', count: 5 },
    { id: 5, name: 'Furniture', count: 3 }
  ],
  PRODUCTS: [
    { id: 1, name: 'Used Jeans', description: 'Good condition jeans', price: 5000, category: 'Clothing', seller: 'Alice Seller', sellerId: 2, image: 'https://via.placeholder.com/400' },
    { id: 2, name: 'T-Shirt', description: 'Cotton t-shirt', price: 3000, category: 'Clothing', seller: 'Alice Seller', sellerId: 2, image: 'https://via.placeholder.com/400' },
    { id: 3, name: 'Java Textbook', description: 'Java programming book', price: 15000, category: 'Books', seller: 'Alice Seller', sellerId: 2, image: 'https://via.placeholder.com/400' }
  ]
}

// Helper to get data
const getData = (key) => {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : null
}

// Helper to set data
const setData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data))
}

// Initialize DB
export const initDB = () => {
  const currentVersion = localStorage.getItem('thrift_db_version')
  
  if (currentVersion !== DB_VERSION) {
    // Clear old data and re-seed
    console.log('Migrating DB to version', DB_VERSION)
    localStorage.clear()
    localStorage.setItem('thrift_db_version', DB_VERSION)
    
    setData(DB_KEYS.USERS, SEED_DATA.USERS)
    setData(DB_KEYS.CATEGORIES, SEED_DATA.CATEGORIES)
    setData(DB_KEYS.PRODUCTS, SEED_DATA.PRODUCTS)
    setData(DB_KEYS.ORDERS, [])
    setData(DB_KEYS.REVIEWS, [])
    setData(DB_KEYS.CARTS, {})
  } else {
    // Normal initialization if keys missing
    if (!getData(DB_KEYS.USERS)) setData(DB_KEYS.USERS, SEED_DATA.USERS)
    if (!getData(DB_KEYS.CATEGORIES)) setData(DB_KEYS.CATEGORIES, SEED_DATA.CATEGORIES)
    if (!getData(DB_KEYS.PRODUCTS)) setData(DB_KEYS.PRODUCTS, SEED_DATA.PRODUCTS)
    if (!getData(DB_KEYS.ORDERS)) setData(DB_KEYS.ORDERS, [])
    if (!getData(DB_KEYS.REVIEWS)) setData(DB_KEYS.REVIEWS, [])
    if (!getData(DB_KEYS.CARTS)) setData(DB_KEYS.CARTS, {})
  }
}

export const mockDb = {
  // Users
  getUsers: () => getData(DB_KEYS.USERS) || [],
  getUserByEmail: (email) => {
    const users = getData(DB_KEYS.USERS) || []
    return users.find(u => u.email === email)
  },
  createUser: (userData) => {
    const users = getData(DB_KEYS.USERS) || []
    const newUser = { ...userData, id: Date.now(), role: 'USER', status: 'active' }
    users.push(newUser)
    setData(DB_KEYS.USERS, users)
    return newUser
  },
  deleteUser: (id) => {
    const users = getData(DB_KEYS.USERS) || []
    const filtered = users.filter(u => u.id !== id)
    setData(DB_KEYS.USERS, filtered)
  },

  // Products
  getProducts: () => getData(DB_KEYS.PRODUCTS) || [],
  addProduct: (product) => {
    const products = getData(DB_KEYS.PRODUCTS) || []
    const newProduct = { ...product, id: Date.now() }
    products.push(newProduct)
    setData(DB_KEYS.PRODUCTS, products)
    return newProduct
  },
  updateProduct: (id, updates) => {
    const products = getData(DB_KEYS.PRODUCTS) || []
    const index = products.findIndex(p => p.id === id)
    if (index !== -1) {
      products[index] = { ...products[index], ...updates }
      setData(DB_KEYS.PRODUCTS, products)
      return products[index]
    }
    return null
  },
  deleteProduct: (id) => {
    const products = getData(DB_KEYS.PRODUCTS) || []
    const filtered = products.filter(p => p.id !== id)
    setData(DB_KEYS.PRODUCTS, filtered)
  },

  // Categories
  getCategories: () => getData(DB_KEYS.CATEGORIES) || [],
  addCategory: (name) => {
    const categories = getData(DB_KEYS.CATEGORIES) || []
    const newCategory = { id: Date.now(), name, count: 0 }
    categories.push(newCategory)
    setData(DB_KEYS.CATEGORIES, categories)
    return newCategory
  },
  deleteCategory: (id) => {
    const categories = getData(DB_KEYS.CATEGORIES) || []
    setData(DB_KEYS.CATEGORIES, categories.filter(c => c.id !== id))
  },

  // Orders
  getOrders: () => getData(DB_KEYS.ORDERS) || [],
  createOrder: (order) => {
    const orders = getData(DB_KEYS.ORDERS) || []
    const newOrder = { ...order, id: `ORD-${Date.now()}`, date: new Date().toISOString().split('T')[0], status: 'Processing' }
    orders.unshift(newOrder) // Add to top
    setData(DB_KEYS.ORDERS, orders)
    return newOrder
  },

  // Cart
  getCart: (userId) => {
    const carts = getData(DB_KEYS.CARTS) || {}
    return carts[userId] || []
  },
  addToCart: (userId, product) => {
    const carts = getData(DB_KEYS.CARTS) || {}
    const userCart = carts[userId] || []
    const existingItem = userCart.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      userCart.push({ ...product, quantity: 1 })
    }
    
    carts[userId] = userCart
    setData(DB_KEYS.CARTS, carts)
    return userCart
  },
  removeFromCart: (userId, productId) => {
    const carts = getData(DB_KEYS.CARTS) || {}
    if (carts[userId]) {
      carts[userId] = carts[userId].filter(item => item.id !== productId)
      setData(DB_KEYS.CARTS, carts)
    }
    return carts[userId] || []
  },
  clearCart: (userId) => {
    const carts = getData(DB_KEYS.CARTS) || {}
    delete carts[userId]
    setData(DB_KEYS.CARTS, carts)
  }
}

// Initialize on load
initDB()
