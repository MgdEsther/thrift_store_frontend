import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const Cart = () => {
  const { cart, total, removeFromCart, updateQuantity, checkout } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    
    setIsCheckingOut(true)
    try {
      const success = await checkout()
      if (success) {
        alert('Order placed successfully!')
        navigate('/orders')
      }
    } catch (error) {
      alert('Checkout failed. Please try again.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="p-6 max-w-4xl mx-auto text-center py-24">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Your cart is empty</h1>
        <p className="text-slate-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products" 
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 font-medium"
        >
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.productId} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center gap-6 group">
              <div className="w-20 h-20 bg-slate-50 rounded-xl flex items-center justify-center text-3xl shadow-inner">
                📦
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 text-lg">{item.productName}</h3>
                <p className="text-indigo-600 font-bold mt-1">RWF {item.price?.toLocaleString()}</p>
              </div>
              
              <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-lg border border-slate-100">
                <button 
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-slate-50 transition-colors text-slate-600"
                >
                  -
                </button>
                <span className="w-8 text-center font-bold text-slate-700">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-slate-50 transition-colors text-slate-600"
                >
                  +
                </button>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.productId)}
                className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">RWF {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="border-t border-slate-100 pt-4 flex justify-between">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-lg font-bold text-indigo-600">RWF {total.toLocaleString()}</span>
              </div>
            </div>
            
            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full py-4 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isCheckingOut ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                'Place Order'
              )}
            </button>
            
            <p className="text-xs text-slate-400 text-center mt-4">
              Secure checkout powered by Thrift Store
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
