import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import AuthContext from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    startDate: '',
    endDate: '',
    message: '',
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalPrice = () => {
    if (!bookingData.startDate || !bookingData.endDate || !product) return 0;

    const start = new Date(bookingData.startDate);
    const end = new Date(bookingData.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let multiplier = diffDays;
    if (product.priceUnit === 'hour') multiplier = diffDays * 24;
    if (product.priceUnit === 'week') multiplier = diffDays / 7;
    if (product.priceUnit === 'month') multiplier = diffDays / 30;

    return (product.price * multiplier).toFixed(2);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user) {
      navigate('/login');
      return;
    }

    if (new Date(bookingData.startDate) >= new Date(bookingData.endDate)) {
      setError('End date must be after start date');
      return;
    }

    setBookingLoading(true);

    try {
      const totalPrice = calculateTotalPrice();
      await API.post('/bookings', {
        product: id,
        ...bookingData,
        totalPrice,
      });
      setSuccess('Booking request submitted successfully!');
      setBookingData({ startDate: '', endDate: '', message: '' });
      setTimeout(() => navigate('/my-bookings'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="h-96 md:h-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">
                  {product.name}
                </h1>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    product.available
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {product.available ? 'Available' : 'Unavailable'}
                </span>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-primary-600">
                  ${product.price}
                </span>
                <span className="text-xl text-gray-500">
                  /{product.priceUnit}
                </span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <span className="font-semibold text-gray-700 w-24">
                    Category:
                  </span>
                  <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
                {product.location && (
                  <div className="flex items-center">
                    <span className="font-semibold text-gray-700 w-24">
                      Location:
                    </span>
                    <span className="text-gray-600">📍 {product.location}</span>
                  </div>
                )}
                <div className="flex items-center">
                  <span className="font-semibold text-gray-700 w-24">
                    Owner:
                  </span>
                  <span className="text-gray-600">{product.owner.name}</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Booking Form */}
              {product.available && (
                <div className="border-t pt-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Book This Item
                  </h3>

                  {error && (
                    <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
                      {error}
                    </div>
                  )}

                  {success && (
                    <div className="mb-4 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md">
                      {success}
                    </div>
                  )}

                  <form onSubmit={handleBooking} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={bookingData.startDate}
                        onChange={(e) =>
                          setBookingData({
                            ...bookingData,
                            startDate: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        type="date"
                        required
                        min={bookingData.startDate || new Date().toISOString().split('T')[0]}
                        value={bookingData.endDate}
                        onChange={(e) =>
                          setBookingData({
                            ...bookingData,
                            endDate: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Message (Optional)
                      </label>
                      <textarea
                        rows="3"
                        value={bookingData.message}
                        onChange={(e) =>
                          setBookingData({
                            ...bookingData,
                            message: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Any special requests or questions..."
                      />
                    </div>

                    {bookingData.startDate && bookingData.endDate && (
                      <div className="bg-primary-50 p-4 rounded-md">
                        <p className="text-sm text-gray-700">
                          Estimated Total:
                          <span className="text-2xl font-bold text-primary-600 ml-2">
                            ${calculateTotalPrice()}
                          </span>
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-md font-medium disabled:opacity-50"
                    >
                      {bookingLoading ? 'Submitting...' : 'Submit Booking Request'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
