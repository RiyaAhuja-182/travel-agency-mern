import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner/PageBanner'

// Sample destinations data
const destinations = [
  {
    id: 1,
    name: "Essential Europe",
    price: 80000,
    image: "https://images.unsplash.com/photo-1493707553966-283afac8c358?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: 2,
    name: "Tropical Escape",
    price: 25000,
    image: "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80"
  },
  {
    id: 3,
    name: "Asian Adventure",
    price: 40000,
    image: "https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  },
  {
    id: 4,
    name: "Island Getaway",
    price: 20000,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80"
  },
  {
    id: 5,
    name: "American Road Trip",
    price: 50000,
    image: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
  }
]

const Booking = () => {
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const destinationId = queryParams.get('destination')
  
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    travelers: 1,
    departureDate: '',
    returnDate: '',
    specialRequests: '',
    agreeTerms: false
  })
  
  const [bookingStep, setBookingStep] = useState(1)
  const [formErrors, setFormErrors] = useState({})
  const [bookingComplete, setBookingComplete] = useState(false)
  const [bookingReference, setBookingReference] = useState('')
  
  useEffect(() => {
    if (destinationId) {
      const foundDestination = destinations.find(dest => dest.id === parseInt(destinationId))
      if (foundDestination) {
        setSelectedDestination(foundDestination)
        setBookingStep(2)
      }
    }
  }, [destinationId])
  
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
    if (!formData.departureDate) errors.departureDate = 'Departure date is required'
    if (!formData.returnDate) errors.returnDate = 'Return date is required'
    if (new Date(formData.returnDate) <= new Date(formData.departureDate)) {
      errors.returnDate = 'Return date must be after departure date'
    }
    if (!formData.agreeTerms) errors.agreeTerms = 'You must agree to the terms and conditions'
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      // Simulate booking submission
      setBookingStep(3)
      
      // Generate a random booking reference
      const reference = `TA-${Math.floor(100000 + Math.random() * 900000)}`
      setBookingReference(reference)
      
      // Simulate API call delay
      setTimeout(() => {
        setBookingComplete(true)
      }, 2000)
    } else {
      // Scroll to first error
      const firstErrorField = Object.keys(formErrors)[0]
      const errorElement = document.querySelector(`[name="${firstErrorField}"]`)
      if (errorElement) errorElement.focus()
    }
  }
  
  const calculateTotalPrice = () => {
    if (!selectedDestination) return 0
    return selectedDestination.price * formData.travelers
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
                    key={destination.id}
                    onClick={() => handleDestinationSelect(destination)}
                    className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer ${
                      selectedDestination?.id === destination.id ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={destination.image} 
                        alt={destination.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 text-center">
                      <h3 className="font-bold text-xl text-secondary mb-2">{destination.name}</h3>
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
                    src={selectedDestination.image} 
                    alt={selectedDestination.name} 
                    className="w-20 h-16 object-cover rounded-md"
                  />
                  <div>
                    <h3 className="font-bold text-secondary">{selectedDestination.name}</h3>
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
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
                      <label htmlFor="departureDate" className="block text-gray-700 mb-1 font-medium">Departure Date*</label>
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
                    
                    <div>
                      <label htmlFor="returnDate" className="block text-gray-700 mb-1 font-medium">Return Date*</label>
                      <input
                        type="date"
                        id="returnDate"
                        name="returnDate"
                        value={formData.returnDate}
                        onChange={handleChange}
                        min={formData.departureDate || new Date().toISOString().split('T')[0]}
                        className={`w-full px-4 py-2 border ${formErrors.returnDate ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
                      />
                      {formErrors.returnDate && <p className="text-red-500 text-sm mt-1">{formErrors.returnDate}</p>}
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
                      Booking Reference: <span className="text-primary">{bookingReference}</span>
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
                          <span className="text-gray-600">Travelers:</span>
                          <span className="font-medium">{formData.travelers}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Departure:</span>
                          <span className="font-medium">{new Date(formData.departureDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-200">
                          <span className="text-gray-600">Return:</span>
                          <span className="font-medium">{new Date(formData.returnDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between py-2 font-bold">
                          <span>Total Paid:</span>
                          <span className="text-primary">₹{calculateTotalPrice().toLocaleString()}</span>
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
                      <Link to="/contact" className="btn btn-secondary text-center">Have Questions?</Link>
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
