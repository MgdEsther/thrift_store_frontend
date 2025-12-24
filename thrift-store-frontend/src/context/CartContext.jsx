import React, { createContext, useState, useContext, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { orderAPI } from '../services/api'

const CartContext = createContext({})

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)

  // Load cart from localStorage when user changes
  useEffect(() => {
    if (user && user.role === 'USER') {
      const savedCart = localStorage.getItem(`cart_${user.id}`)
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      } else {
        setCart([])
      }
    } else {
      setCart([])
    }
  }, [user])

  // Save cart to localStorage
  useEffect(() => {
    if (user && user.role === 'USER') {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart))
    }
    const newTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    setTotal(newTotal)
  }, [cart, user])

  const addToCart = (product) => {
    if (!user || user.role !== 'USER') {
      alert('Only registered buyers can add to cart')
      return
    }
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.productId === product.id)
      if (existingItem) {
        return prevCart.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      }
      return [...prevCart, { 
        productId: product.id, 
        productName: product.name, 
        price: product.price, 
        quantity: 1,
        sellerId: product.userId // Important for seller tracking
      }]
    })
    alert('Added to cart!')
  }

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.productId !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return
    setCart(prevCart => prevCart.map(item => 
      item.productId === productId ? { ...item, quantity } : item
    ))
  }

  const clearCart = () => {
    setCart([])
    if (user) {
      localStorage.removeItem(`cart_${user.id}`)
    }
  }

  const checkout = async () => {
    if (cart.length === 0 || !user) return false
    
    try {
      const orderData = {
        userId: user.id,
        items: cart,
        totalAmount: total,
        status: 'PENDING'
      }
      
      await orderAPI.create(orderData)
      clearCart()
      return true
    } catch (error) {
      console.error('Checkout failed:', error)
      throw error
    }
  }

  return (
    <CartContext.Provider value={{
      cart,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      checkout
    }}>
      {children}
    </CartContext.Provider>
  )
}
