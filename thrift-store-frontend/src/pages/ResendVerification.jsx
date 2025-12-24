import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const ResendVerification = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    
    try {
      await api.post('/auth/resend-verification', null, {
        params: { email }
      })
      setMessage('Verification code sent! Check your email.')
    } catch (err) {
      setMessage('Error: ' + (err.response?.data || 'Failed to send'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Resend Verification
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter your email to resend verification code
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Email address"
            />
          </div>

          {message && (
            <div className={`px-4 py-3 rounded ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
              {message}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Sending...' : 'Resend Code'}
            </button>
          </div>

          <div className="text-sm text-center space-y-2">
            <Link to="/login" className="block font-medium text-blue-600 hover:text-blue-500">
              Back to Login
            </Link>
            <Link to="/register" className="block font-medium text-blue-600 hover:text-blue-500">
              Need an account? Register
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ResendVerification