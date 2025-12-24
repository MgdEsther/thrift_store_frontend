import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { productAPI, categoryAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

const Products = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, hasPermission } = useAuth()
  const { addToCart } = useCart()
  
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  
  // Filters
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [startsWith, setStartsWith] = useState(false)
  const [categories, setCategories] = useState([])

  const fetchCategories = useCallback(async () => {
    try {
      const response = await categoryAPI.getAll()
      setCategories(response.data || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  // Sync with URL search params
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const urlSearch = params.get('search') || ''
    const urlCategory = params.get('category') || 'all'
    const urlMinPrice = params.get('minPrice') || ''
    const urlMaxPrice = params.get('maxPrice') || ''
    const urlPage = parseInt(params.get('page') || '0')
    
    setSearch(urlSearch)
    setCategory(urlCategory)
    setMinPrice(urlMinPrice)
    setMaxPrice(urlMaxPrice)
    setPage(urlPage)
  }, [location.search])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const response = await productAPI.getAll(
        page,
        10,
        search,
        category === 'all' ? '' : category,
        minPrice,
        maxPrice,
        startsWith
      )
      setProducts(response.data.products || [])
      setTotalPages(response.data.totalPages || 0)
      setTotalItems(response.data.totalItems || 0)
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [page, search, category, minPrice, maxPrice, startsWith])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setPage(0)
    // Update URL
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (category !== 'all') params.set('category', category)
    if (minPrice) params.set('minPrice', minPrice)
    if (maxPrice) params.set('maxPrice', maxPrice)
    params.set('page', '0')
    navigate({ search: params.toString() })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id)
        fetchProducts()
      } catch (error) {
        console.error('Error deleting product:', error)
        alert('Failed to delete product')
      }
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Products</h1>
          <p className="text-slate-500 mt-1">Discover and manage unique thrift items</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={fetchProducts}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-sm"
          >
            <span>🔄</span> Refresh
          </button>
          
          {hasPermission('add_products') && (
            <Link 
              to="/add-product" 
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
            >
              + Add Product
            </Link>
          )}
        </div>
      </div>

      {/* Search and Filters Card */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white shadow-xl shadow-slate-200/50">
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 relative">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Search Products</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Product name, description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-700"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Category</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
                setPage(0)
              }}
              className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-700 appearance-none"
            >
              <option value="all">All Categories</option>
              {categories.length > 0 ? (
                categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))
              ) : (
                ['Clothing', 'Electronics', 'Books', 'Shoes', 'Furniture'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))
              )}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Min Price</label>
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-700"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Max Price</label>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-slate-700"
            />
          </div>

          <div className="md:col-span-12 flex items-center justify-between mt-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={startsWith}
                onChange={(e) => setStartsWith(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">Match from start only</span>
            </label>
            
            <button 
              type="submit" 
              className="px-8 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 font-medium"
            >
              Apply Filters
            </button>
          </div>
        </form>
      </div>

      {/* Products Grid/Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500 font-medium">Fetching products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-slate-900">No products found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your filters or search terms</p>
            <button 
              onClick={() => {
                setSearch('')
                setCategory('all')
                setMinPrice('')
                setMaxPrice('')
                setPage(0)
              }}
              className="mt-6 text-indigo-600 font-semibold hover:text-indigo-700"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-xl shadow-inner">
                            {product.category === 'Clothing' ? '👕' : 
                             product.category === 'Electronics' ? '💻' : 
                             product.category === 'Books' ? '📚' : 
                             product.category === 'Shoes' ? '👟' : '📦'}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                              {product.name}
                            </div>
                            <div className="text-sm text-slate-500 line-clamp-1 max-w-xs">
                              {product.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full border border-indigo-100">
                          {product.category || 'Uncategorized'}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="font-bold text-slate-900">
                          RWF {product.price?.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        {product.available ? (
                          <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            In Stock
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 text-slate-400 text-sm font-medium">
                            <span className="w-2 h-2 bg-slate-300 rounded-full"></span>
                            Sold Out
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          {user?.role === 'USER' && (
                            <button
                              onClick={() => addToCart(product)}
                              disabled={!product.available}
                              className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Add to Cart"
                            >
                              🛒
                            </button>
                          )}
                          
                          {hasPermission('manage_products') && (
                            <>
                              <Link
                                to={`/edit-product/${product.id}`}
                                className="p-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-600 hover:text-white transition-all"
                                title="Edit Product"
                              >
                                ✏️
                              </Link>
                              <button
                                onClick={() => handleDelete(product.id)}
                                className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all"
                                title="Delete Product"
                              >
                                🗑️
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-5 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-sm text-slate-500">
                Showing <span className="font-bold text-slate-900">{products.length}</span> of <span className="font-bold text-slate-900">{totalItems}</span> products
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(prev => Math.max(0, prev - 1))}
                  disabled={page === 0}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm"
                >
                  Previous
                </button>
                
                <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${
                        page === i 
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage(prev => prev + 1)}
                  disabled={page >= totalPages - 1}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Products