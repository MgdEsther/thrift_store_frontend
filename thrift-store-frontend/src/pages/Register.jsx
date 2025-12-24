import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { locationAPI } from '../services/api'

const Register = () => {
  const navigate = useNavigate()
  const { register, verifyEmail } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1) // 1 = register, 2 = verify email
  
  // Location State
  const [provinces, setProvinces] = useState([])
  const [districts, setDistricts] = useState([])
  const [sectors, setSectors] = useState([])
  const [cells, setCells] = useState([])
  const [villages, setVillages] = useState([])

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'USER',
    // Location Fields
    province: '',
    district: '',
    sector: '',
    cell: '',
    village: ''
  })
  
  const [verificationData, setVerificationData] = useState({
    email: '',
    code: ''
  })

  // Fetch Provinces on Mount
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const data = await locationAPI.getProvinces()
        setProvinces(data)
      } catch (error) {
        console.error('Error fetching provinces:', error)
      }
    }
    fetchProvinces()
  }, [])

  // Handle Location Changes
  useEffect(() => {
    if (formData.province) {
      // Fetch districts for selected province
      // Assuming formData.province is the ID or Code. 
      // If it's ID, we pass ID. If code, we pass code.
      // Let's assume we store the ID in value, but for now let's check what we render.
      // We render <option value={p}>{p}</option> which is the object if not careful.
      // We should render <option value={p.id}>{p.name}</option>
      
      // Wait, I need to update the render part too.
      // Let's first update the logic to fetch children.
      const fetchDistricts = async () => {
        try {
           // We need to pass the parent ID. 
           // If formData.province is the ID:
           const data = await locationAPI.getByParent(formData.province)
           setDistricts(data)
        } catch (e) { console.error(e) }
      }
      fetchDistricts()
      setSectors([])
      setCells([])
      setVillages([])
    }
  }, [formData.province])

  useEffect(() => {
    if (formData.district) {
      const fetchSectors = async () => {
        try {
           const data = await locationAPI.getByParent(formData.district)
           setSectors(data)
        } catch (e) { console.error(e) }
      }
      fetchSectors()
      setCells([])
      setVillages([])
    }
  }, [formData.district])

  useEffect(() => {
    if (formData.sector) {
      const fetchCells = async () => {
        try {
           const data = await locationAPI.getByParent(formData.sector)
           setCells(data)
        } catch (e) { console.error(e) }
      }
      fetchCells()
      setVillages([])
    }
  }, [formData.sector])

  useEffect(() => {
    if (formData.cell) {
      const fetchVillages = async () => {
        try {
           const data = await locationAPI.getByParent(formData.cell)
           setVillages(data)
        } catch (e) { console.error(e) }
      }
      fetchVillages()
    }
  }, [formData.cell])

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    // Validate password strength
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      // Remove confirmPassword before sending
      const { confirmPassword, ...dataToSend } = formData
      
      await register(dataToSend)
      
      // Show verification step
      setVerificationData({ email: formData.email, code: '' })
      setStep(2)
      alert('Verification code sent to your email! Check your inbox.')
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyEmail = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await verifyEmail(verificationData.email, verificationData.code)
      alert('Email verified successfully! You can now login.')
      navigate('/login')
    } catch (err) {
      setError(err.message || 'Verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {step === 1 ? 'Create your account' : 'Verify your email'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {step === 1 ? 'Join Thrift Store as a buyer or seller' : 'Enter the code sent to your email'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {step === 1 ? (
          // Registration Form
          <form className="mt-8 space-y-6" onSubmit={handleRegister}>
            <div className="rounded-md shadow-sm space-y-4">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>

              {/* Location Hierarchy */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Province *</label>
                  <select
                    required
                    value={formData.province}
                    onChange={(e) => setFormData({...formData, province: e.target.value, district: '', sector: '', cell: '', village: ''})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select Province</option>
                    {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">District *</label>
                  <select
                    required
                    disabled={!formData.province}
                    value={formData.district}
                    onChange={(e) => setFormData({...formData, district: e.target.value, sector: '', cell: '', village: ''})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                  >
                    <option value="">Select District</option>
                    {districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sector *</label>
                  <select
                    required
                    disabled={!formData.district}
                    value={formData.sector}
                    onChange={(e) => setFormData({...formData, sector: e.target.value, cell: '', village: ''})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                  >
                    <option value="">Select Sector</option>
                    {sectors.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Cell *</label>
                  <select
                    required
                    disabled={!formData.sector}
                    value={formData.cell}
                    onChange={(e) => setFormData({...formData, cell: e.target.value, village: ''})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                  >
                    <option value="">Select Cell</option>
                    {cells.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Village *</label>
                  <select
                    required
                    disabled={!formData.cell}
                    value={formData.village}
                    onChange={(e) => setFormData({...formData, village: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                  >
                    <option value="">Select Village</option>
                    {villages.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Password *</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Confirm Password *</label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Register as: *</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="USER">Buyer</option>
                  <option value="SELLER">Seller</option>
                </select>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>

            <div className="text-sm text-center">
              <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
                Already have an account? Sign in
              </Link>
            </div>
          </form>
        ) : (
          // Email Verification Form
          <form className="mt-8 space-y-6" onSubmit={handleVerifyEmail}>
            <div>
              <p className="text-sm text-gray-600 mb-4">
                We sent a 6-digit code to <span className="font-semibold">{verificationData.email}</span>
              </p>
              
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter verification code *
              </label>
              <input
                type="text"
                maxLength={6}
                required
                value={verificationData.code}
                onChange={(e) => setVerificationData({...verificationData, code: e.target.value})}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-center text-2xl tracking-widest"
                placeholder="123456"
              />
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading || verificationData.code.length !== 6}
                className="flex-1 py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Verify Email'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Register