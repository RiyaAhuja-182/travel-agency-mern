import { useState } from 'react'
import PageBanner from '../../components/PageBanner/PageBanner'
import { contactsAPI } from '../../services/api'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    error: false,
    message: ''
  })
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      setFormStatus({ submitted: false, loading: true, error: false, message: '' })
      
      // Submit to API
      const response = await contactsAPI.create(formData)
      
      setFormStatus({
        submitted: true,
        loading: false,
        error: false,
        message: response.message || 'Thank you for your message! Our team will contact you shortly.'
      })
      
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
      
      // Reset form status after 5 seconds
      setTimeout(() => {
        setFormStatus({
          submitted: false,
          loading: false,
          error: false,
          message: ''
        })
      }, 5000)
    } catch (error) {
      setFormStatus({
        submitted: false,
        loading: false,
        error: true,
        message: error.message || 'Failed to send message. Please try again.'
      })
    }
  }
  
  return (
    <div className="pt-16 bg-white">
      <PageBanner 
        title="Contact Us" 
        subtitle="We'd love to hear from you"
        backgroundImage="https://images.unsplash.com/photo-1528747045269-390fe33c19f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
      />
      
      <div className="container py-16 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-secondary mb-6">Get in Touch</h2>
            <p className="text-gray-600 mb-8">
              Have questions about our travel packages or need assistance planning your dream vacation? 
              Our friendly team is here to help you every step of the way.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="font-bold text-xl text-primary mb-3">Email Us</h3>
                <p className="text-gray-600">info@travelagency.com</p>
                <p className="text-gray-600">bookings@travelagency.com</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">📞</div>
                <h3 className="font-bold text-xl text-primary mb-3">Call Us</h3>
                <p className="text-gray-600">+1 (555) 123-4567</p>
                <p className="text-gray-600">+1 (555) 765-4321</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="font-bold text-xl text-primary mb-3">Visit Us</h3>
                <p className="text-gray-600">123 Travel Lane</p>
                <p className="text-gray-600">Journey City, TC 54321</p>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-xl text-primary mb-3">Business Hours</h3>
              <p className="text-gray-600 mb-1">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-600 mb-1">Saturday: 10:00 AM - 4:00 PM</p>
              <p className="text-gray-600 mb-1">Sunday: Closed</p>
              <p className="text-gray-600 italic mt-3">24/7 Emergency Travel Support Available</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-secondary mb-6">Send Us a Message</h2>
            
            {formStatus.submitted && (
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded">
                <p>{formStatus.message}</p>
              </div>
            )}
            
            {formStatus.error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                <p>{formStatus.message}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="bg-white">
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 mb-2 font-medium">Full Name</label>
                <input 
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary bg-white text-gray-800"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">Email Address</label>
                <input 
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="phone" className="block text-gray-700 mb-2 font-medium">Phone Number</label>
                <input 
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="subject" className="block text-gray-700 mb-2 font-medium">Subject*</label>
                <input 
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  required
                  disabled={formStatus.loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 mb-2 font-medium">Message*</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows="6"
                  required
                  disabled={formStatus.loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={formStatus.loading}
                className="w-full bg-primary text-white py-3 rounded-md font-medium hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus.loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-secondary mb-6">Our Location</h2>
          <div className="h-96 bg-gray-100 rounded-xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80" 
              alt="Our Office Location Map" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div>
          <h2 className="text-3xl font-bold text-secondary mb-10 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-xl text-primary mb-3">How do I book a travel package?</h3>
              <p className="text-gray-600">You can book directly through our website by browsing our destinations and clicking the "Book Now" button, or contact us by phone or email for personalized assistance.</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-xl text-primary mb-3">What payment methods do you accept?</h3>
              <p className="text-gray-600">We accept all major credit cards, bank transfers, and PayPal. For certain destinations, we also offer payment plans.</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-xl text-primary mb-3">Can I customize my travel package?</h3>
              <p className="text-gray-600">Absolutely! We specialize in creating custom travel experiences. Contact our team to discuss your specific requirements.</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-xl text-primary mb-3">What is your cancellation policy?</h3>
              <p className="text-gray-600">Our standard policy allows free cancellation up to 30 days before departure. Specific terms vary by destination and package.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
