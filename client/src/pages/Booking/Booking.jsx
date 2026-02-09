import { useState, useEffect } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import PageBanner from '../../components/PageBanner/PageBanner'
import { destinationsAPI, bookingsAPI } from '../../services/api'

const Booking = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const queryParams = new URLSearchParams(location.search)
  const destinationId = queryParams.get('destination')
  
  const [destinations, setDestinations] = useState([])
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    travelers: 1,
    departureDate: '',
    specialRequests: '',
    agreeTerms: false
  })
  
  const [bookingStep, setBookingStep] = useState(1)
  const [formErrors, setFormErrors] = useState({})
  const [bookingComplete, setBookingComplete] = useState(false)
  const [bookingData, setBookingData] = useState(null)
  
  useEffect(() => {
    fetchDestinations()
  }, [])
  
  useEffect(() => {
    if (destinationId && destinations.length > 0) {
      const foundDestination = destinations.find(dest => dest._id === destinationId)
      if (foundDestination) {
        setSelectedDestination(foundDestination)
        setBookingStep(2)
      }
    }
  }, [destinationId, destinations])
  
  const fetchDestinations = async () => {
    try {
      setLoading(true)
      const response = await destinationsAPI.getAll()
      setDestinations(response.data || [])
    } catch (error) {
      console.error('Error fetching destinations:', error)
      alert('Failed to load destinations. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const handleDestinationSelect = (destination) => {
    setSelectedDestination(destination)
    setBookingStep(2)
  }
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  const validateForm = () => {
    const errors = {}
    
    if (!formData.firstName.trim()) errors.firstName = 'First name is required'
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required'
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid'
    }
    if (!formData.phone.trim()) errors.phone = 'Phone number is required'
    if (!formData.departureDate) errors.departureDate = 'Travel date is required'
    if (!formData.agreeTerms) errors.agreeTerms = 'You must agree to the terms and conditions'
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      // Scroll to first error
      const firstErrorField = Object.keys(formErrors)[0]
      const errorElement = document.querySelector(`[name="${firstErrorField}"]`)
      if (errorElement) errorElement.focus()
      return
    }

    try {
      setSubmitting(true)
      setBookingStep(3)
      
      // Prepare booking data
      const bookingPayload = {
        destination: selectedDestination._id,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        numberOfPeople: parseInt(formData.travelers),
        travelDate: formData.departureDate,
        specialRequests: formData.specialRequests
      }
      
      // Submit to API
      const response = await bookingsAPI.create(bookingPayload)
      
      setBookingData(response.data)
      setBookingComplete(true)
    } catch (error) {
      console.error('Error creating booking:', error)
      alert('Failed to create booking. Please try again.')
      setBookingStep(2)
    } finally {
      setSubmitting(false)
    }
  }
  
  const calculateTotalPrice = () => {
    if (!selectedDestination) return 0
    return selectedDestination.price * formData.travelers
  }
  
  if (loading) {
    return (
      <div className="pt-16">
        <PageBanner 
          title="Book Your Dream Vacation" 
          subtitle="Just a few steps away from your next adventure"
          backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80"
        />
        <div className="container py-16">
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading destinations...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="pt-16">
      <PageBanner 
        title="Book Your Dream Vacation" 
        subtitle="Just a few steps away from your next adventure"
        backgroundImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80"
      />
      
      <div className="container py-16">
        {/* Booking steps */}
        <div className="relative flex justify-between mb-12">
          <div className="absolute top-1/2 h-0.5 bg-gray-200 w-full -z-10"></div>
          
          <div className={`flex flex-col items-center w-1/3 ${bookingStep >= 1 ? 'text-secondary' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
              bookingStep > 1 ? 'bg-green-500 text-white' : 
              bookingStep === 1 ? 'bg-primary text-white border-4 border-primary/20' : 
              'bg-gray-200 text-gray-500'
            }`}>
              {bookingStep > 1 ? '✓' : '1'}
            </div>
            <span className="font-medium text-sm">Select Destination</span>
          </div>
          
          <div className={`flex flex-col items-center w-1/3 ${bookingStep >= 2 ? 'text-secondary' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
              bookingStep > 2 ? 'bg-green-500 text-white' : 
              bookingStep === 2 ? 'bg-primary text-white border-4 border-primary/20' : 
              'bg-gray-200 text-gray-500'
            }`}>
              {bookingStep > 2 ? '✓' : '2'}
            </div>
            <span className="font-medium text-sm">Complete Details</span>
          </div>
          
          <div className={`flex flex-col items-center w-1/3 ${bookingStep >= 3 ? 'text-secondary' : 'text-gray-400'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
              bookingStep === 3 ? 'bg-primary text-white border-4 border-primary/20' : 
              'bg-gray-200 text-gray-500'
            }`}>
              3
            </div>
            <span className="font-medium text-sm">Confirmation</span>
          </div>
        </div>
        
        <div className="booking-content">
          {/* Destination selection */}
          {bookingStep === 1 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary text-center mb-8">Select Your Destination</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {destinations.map(destination => (
                  <div 
                    key={destination._id}
                    onClick={() => handleDestinationSelect(destination)}
                    className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer ${
                      selectedDestination?._id === destination._id ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={destination.imageUrl} 
                        alt={destination.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 text-center">
                      <h3 className="font-bold text-xl text-secondary mb-2">{destination.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{destination.city}, {destination.country}</p>
                      <p className="text-primary font-bold mb-4">₹{destination.price.toLocaleString()}</p>
                      <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors">
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Booking form */}
          {bookingStep === 2 && selectedDestination && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-secondary text-center mb-8">Complete Your Booking</h2>
              
              <div className="bg-gray-50 p-4 rounded-xl flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedDestination.imageUrl} 
                    alt={selectedDestination.name} 
                    className="w-20 h-16 object-cover rounded-md"
                  />
                  <div>
                    <h3 className="font-bold text-secondary">{selectedDestination.name}</h3>
                    <p className="text-sm text-gray-600">{selectedDestination.city}, {selectedDestination.country}</p>
                    <p className="text-primary font-medium">₹{selectedDestination.price.toLocaleString()} per person</p>
                  </div>
                </div>
                <button 
                  onClick={() => setBookingStep(1)} 
                  className="text-secondary underline text-sm hover:text-primary"
                >
                  Change
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Traveler Information */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-bold text-secondary mb-4">Traveler Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="firstName" className="block text-gray-700 mb-1 font-medium">First Name*</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${formErrors.firstName ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
                      />
                      {formErrors.firstName && <p className="text-red-500 text-sm mt-1">{formErrors.firstName}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="lastName" className="block text-gray-700 mb-1 font-medium">Last Name*</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${formErrors.lastName ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
                      />
                      {formErrors.lastName && <p className="text-red-500 text-sm mt-1">{formErrors.lastName}</p>}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-gray-700 mb-1 font-medium">Email Address*</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${formErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
                      />
                      {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 mb-1 font-medium">Phone Number*</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${formErrors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
                      />
                      {formErrors.phone && <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>}
                    </div>
                  </div>
                </div>
                
                {/* Trip Details */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-xl font-bold text-secondary mb-4">Trip Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="travelers" className="block text-gray-700 mb-1 font-medium">Number of Travelers</label>
                      <input
                        type="number"
                        id="travelers"
                        name="travelers"
                        min="1"
                        value={formData.travelers}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="departureDate" className="block text-gray-700 mb-1 font-medium">Travel Date*</label>
                      <input
                        type="date"
                        id="departureDate"
                        name="departureDate"
                        value={formData.departureDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={`w-full px-4 py-2 border ${formErrors.departureDate ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
                      />
                      {formErrors.departureDate && <p className="text-red-500 text-sm mt-1">{formErrors.departureDate}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="specialRequests" className="block text-gray-700 mb-1 font-medium">Special Requests (Optional)</label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      rows="4"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      placeholder="Let us know if you have any special requirements or preferences"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                    ></textarea>
                  </div>
                </div>
                
                {/* Booking Summary */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-secondary mb-4">Booking Summary</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Price (per person):</span>
                      <span>₹{selectedDestination.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Number of Travelers:</span>
                      <span>{formData.travelers}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-300 font-bold text-lg">
                      <span className="text-gray-800">Total:</span>
                      <span className="text-primary">₹{calculateTotalPrice().toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 mb-6">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <div>
                    <label htmlFor="agreeTerms" className="text-gray-700">
                      I agree to the <Link to="/terms" target="_blank" className="text-primary hover:underline">terms and conditions</Link>
                    </label>
                    {formErrors.agreeTerms && <p className="text-red-500 text-sm mt-1">{formErrors.agreeTerms}</p>}
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full py-3 bg-primary text-white rounded-md font-medium hover:bg-primary-dark transition-colors"
                >
                  Complete Booking
                </button>
              </form>
            </div>
          )}
          
          {/* Confirmation */}
          {bookingStep === 3 && selectedDestination && (
            <div className="max-w-3xl mx-auto">
              {!bookingComplete ? (
                <div className="text-center py-12">
                  <div className="inline-block w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                  <h2 className="text-2xl font-bold text-secondary mb-2">Processing Your Booking...</h2>
                  <p className="text-gray-600">Please wait while we confirm your reservation.</p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">✓</div>
                  <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-2">Booking Confirmed!</h2>
                  <p className="text-gray-600 mb-8">Thank you for booking with Travel Agency.</p>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm text-left">
                    <h3 className="text-xl font-bold text-secondary mb-2">
                      Booking ID: <span className="text-primary">{bookingData?._id.substring(bookingData._id.length - 8).toUpperCase()}</span>
                    </h3>
                    <p className="text-gray-600 mb-6">We've sent a confirmation email to {formData.email} with all the details of your booking.</p>
                    
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <h4 className="font-bold text-secondary mb-3">Trip Summary</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Destination:</span>
                          <span className="font-medium">{selectedDestination.name}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Location:</span>
                          <span className="font-medium">{selectedDestination.city}, {selectedDestination.country}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Travelers:</span>
                          <span className="font-medium">{formData.travelers}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Travel Date:</span>
                          <span className="font-medium">{new Date(formData.departureDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Status:</span>
                          <span className="font-medium text-yellow-600">Pending Confirmation</span>
                        </div>
                        <div className="flex justify-between py-2 font-bold">
                          <span>Total Amount:</span>
                          <span className="text-primary">₹{bookingData?.totalPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <h4 className="font-bold text-secondary mb-3">What's Next?</h4>
                      <ol className="space-y-2 pl-5 list-decimal">
                        <li>Check your email for a detailed confirmation.</li>
                        <li>Our team will contact you within 24 hours to discuss any specific requirements.</li>
                        <li>Start preparing for your amazing journey!</li>
                      </ol>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <Link to="/" className="btn btn-primary text-center">Return to Homepage</Link>
                      <Link to="/my-bookings" className="btn btn-secondary text-center">View My Bookings</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Booking
