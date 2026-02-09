import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <nav className={`fixed w-full z-50 transition-colors duration-300 border-b ${
      scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
    }`}>
      <div className="container">
        <div className="flex justify-between items-center h-12">
          <Link to="/" className="font-bold text-xl text-primary flex items-center">
            <img 
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80" 
              alt="Travel Agency" 
              className="h-8 w-8 rounded-full object-cover mr-2" 
            />
            Travel Agency
          </Link>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-md text-secondary hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
          
          {/* Desktop menu */}
          <ul className="hidden md:flex items-center space-x-6">
            <li><Link to="/" className="text-secondary text-base hover:text-primary transition-colors py-1.5">Home</Link></li>
            <li><Link to="/services" className="text-secondary text-base hover:text-primary transition-colors py-1.5">Services</Link></li>
            <li><Link to="/destinations" className="text-secondary text-base hover:text-primary transition-colors py-1.5">Destinations</Link></li>
            <li><Link to="/about" className="text-secondary text-base hover:text-primary transition-colors py-1.5">About Us</Link></li>
            <li><Link to="/contact" className="text-secondary text-base hover:text-primary transition-colors py-1.5">Contact</Link></li>
            <li><Link to="/my-bookings" className="text-secondary text-base hover:text-primary transition-colors py-1.5">My Bookings</Link></li>
            <li><Link to="/booking" className="btn btn-primary text-base py-1.5 px-4">Book Now</Link></li>
          </ul>
        </div>
        
        {/* Mobile menu */}
        <div className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white">
            <Link to="/" className="block py-2 px-3 rounded-md text-secondary hover:bg-gray-100">Home</Link>
            <Link to="/services" className="block py-2 px-3 rounded-md text-secondary hover:bg-gray-100">Services</Link>
            <Link to="/destinations" className="block py-2 px-3 rounded-md text-secondary hover:bg-gray-100">Destinations</Link>
            <Link to="/about" className="block py-2 px-3 rounded-md text-secondary hover:bg-gray-100">About Us</Link>
            <Link to="/contact" className="block py-2 px-3 rounded-md text-secondary hover:bg-gray-100">Contact</Link>
            <Link to="/my-bookings" className="block py-2 px-3 rounded-md text-secondary hover:bg-gray-100">My Bookings</Link>
            <Link to="/booking" className="block py-2 px-3 bg-primary text-white rounded-md">Book Now</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
