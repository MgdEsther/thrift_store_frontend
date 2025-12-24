import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })

  useEffect(() => {
    fetchProductDetails()
  }, [id])

  const fetchProductDetails = async () => {
    setLoading(true)
    try {
      // Mock API call for product
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Mock product data
      const mockProduct = {
        id: parseInt(id),
        name: 'Used Jeans',
        description: 'Good condition jeans, barely used. Size 32.',
        price: 5000,
        category: 'Clothing',
        seller: 'Alice Uwase',
        image: 'https://via.placeholder.com/400',
        condition: 'Good',
        postedDate: '2023-10-01'
      }
      setProduct(mockProduct)

      // Mock reviews data (5th Entity)
      const mockReviews = [
        { id: 1, user: 'John Doe', rating: 4, comment: 'Great quality for the price!', date: '2023-10-02' },
        { id: 2, user: 'Jane Smith', rating: 5, comment: 'Exactly as described.', date: '2023-10-03' }
      ]
      setReviews(mockReviews)

    } catch (error) {
      console.error('Error fetching details:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddReview = (e) => {
    e.preventDefault()
    if (!newReview.comment.trim()) return

    const review = {
      id: reviews.length + 1,
      user: `${user.firstName} ${user.lastName}`,
      rating: parseInt(newReview.rating),
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    }

    setReviews([...reviews, review])
    setNewReview({ rating: 5, comment: '' })
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  if (loading) return <div className="p-6 text-center">Loading details...</div>
  if (!product) return <div className="p-6 text-center">Product not found</div>

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="mb-4 text-blue-600 hover:text-blue-800"
      >
        &larr; Back to Products
      </button>

      <div className="bg-white rounded-lg shadow overflow-hidden mb-8">
        <div className="md:flex">
          <div className="md:flex-shrink-0">
            <div className="h-48 w-full md:w-48 bg-gray-300 flex items-center justify-center text-gray-500">
              Product Image
            </div>
          </div>
          <div className="p-8 w-full">
            <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">{product.category}</div>
            <h1 className="block mt-1 text-lg leading-tight font-medium text-black">{product.name}</h1>
            <p className="mt-2 text-gray-500">{product.description}</p>
            
            <div className="mt-4 flex justify-between items-center">
              <span className="text-2xl font-bold text-gray-900">RWF {product.price.toLocaleString()}</span>
              {user?.role === 'USER' && (
                <button
                  onClick={handleAddToCart}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
                >
                  Add to Cart
                </button>
              )}
            </div>

            <div className="mt-6 border-t pt-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Seller: {product.seller}</span>
                <span>Condition: {product.condition}</span>
                <span>Posted: {product.postedDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section (5th Entity) */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Reviews & Ratings</h2>

        {/* Reviews List */}
        <div className="space-y-6 mb-8">
          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="border-b pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{review.user}</span>
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-xl ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-600">{review.comment}</p>
              </div>
            ))
          )}
        </div>

        {/* Add Review Form */}
        {user?.role === 'USER' && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-4">Write a Review</h3>
            <form onSubmit={handleAddReview}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({...newReview, rating: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Terrible</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md"
                  rows="3"
                  placeholder="Share your thoughts..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetails
