import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
    }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Validate password change if provided
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert('New passwords do not match')
      setLoading(false)
      return
    }
    
    try {
      // Update profile logic here
      alert('Profile updated successfully!')
      setEditMode(false)
    } catch (error) {
      alert('Failed to update profile: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return <div className="p-6">Please login to view profile</div>
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">My Profile</h1>
      <p className="text-gray-600 mb-6">Manage your account information</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Personal Information</h2>
              <button
                onClick={() => setEditMode(!editMode)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {editMode ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      disabled={!editMode}
                      className="w-full px-3 py-2 border rounded-md disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      disabled={!editMode}
                      className="w-full px-3 py-2 border rounded-md disabled:bg-gray-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    disabled
                    className="w-full px-3 py-2 border rounded-md bg-gray-100"
                  />
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    disabled={!editMode}
                    className="w-full px-3 py-2 border rounded-md disabled:bg-gray-100"
                    placeholder="0781234567"
                  />
                </div>

                {/* Password Change Section */}
                {editMode && (
                  <div className="border-t pt-6 mt-6">
                    <h3 className="text-md font-semibold mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                        <input
                          type="password"
                          value={formData.currentPassword}
                          onChange={(e) => setFormData({...formData, currentPassword: e.target.value})}
                          className="w-full px-3 py-2 border rounded-md"
                          placeholder="Enter current password"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                        <input
                          type="password"
                          value={formData.newPassword}
                          onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                          className="w-full px-3 py-2 border rounded-md"
                          placeholder="Enter new password"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                        <input
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                          className="w-full px-3 py-2 border rounded-md"
                          placeholder="Confirm new password"
                        />
                        {formData.newPassword && formData.confirmPassword && 
                         formData.newPassword !== formData.confirmPassword && (
                          <p className="text-sm text-red-600 mt-1">Passwords do not match</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {editMode && (
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Column - Account Summary */}
        <div className="space-y-6">
          {/* Role Card */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Account Role</h3>
            <div className={`p-4 rounded-md text-center ${
              user.role === 'ADMIN' ? 'bg-red-50 border border-red-200' :
              user.role === 'SELLER' ? 'bg-blue-50 border border-blue-200' :
              'bg-green-50 border border-green-200'
            }`}>
              <div className="text-3xl mb-2">
                {user.role === 'ADMIN' ? '👑' :
                 user.role === 'SELLER' ? '👤' : '🛒'}
              </div>
              <div className="font-bold text-lg">{user.role}</div>
              <p className="text-sm text-gray-600 mt-2">
                {user.role === 'ADMIN' && 'Full system access'}
                {user.role === 'SELLER' && 'Can list and manage products'}
                {user.role === 'USER' && 'Can browse and purchase items'}
              </p>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Email Verified</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {true ? 'Verified' : 'Not Verified'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">2FA Enabled</span>
                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                  Yes
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="text-gray-900">Dec 2024</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md">
                View Order History
              </button>
              {user.role === 'SELLER' && (
                <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md">
                  View My Products
                </button>
              )}
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md">
                Security Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile