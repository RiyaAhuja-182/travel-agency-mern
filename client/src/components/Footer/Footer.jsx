import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-12 pb-6 border-t">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80" 
                alt="Travel Agency" 
                className="h-8 w-8 rounded-full object-cover mr-2" 
              />
              <h3 className="text-xl font-bold text-primary">Travel Agency</h3>
            </div>
            <p className="text-gray-600 mb-4">Your gateway to unforgettable journeys</p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-primary hover:text-secondary transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" aria-label="Instagram" className="text-primary hover:text-secondary transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" aria-label="Twitter" className="text-primary hover:text-secondary transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" aria-label="Pinterest" className="text-primary hover:text-secondary transition-colors">
                <i className="fab fa-pinterest text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-secondary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/destinations" className="text-gray-600 hover:text-primary transition-colors">Destinations</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-secondary mb-4">Contact</h4>
            <p className="text-gray-600 mb-2">Email: info@travelagency.com</p>
            <p className="text-gray-600 mb-2">Phone: +1 (555) 123-4567</p>
            <p className="text-gray-600">Address: 123 Travel Lane, Journey City</p>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Travel Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
