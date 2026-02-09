import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner/PageBanner'

const allDestinations = [
  {
    id: 1,
    name: "Essential Europe",
    duration: "10 Days",
    locations: "Paris, Rome, Berlin",
    highlights: "City tours, cultural experiences, historical sites",
    price: "Starting at ₹80,000",
    category: "Europe",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1470&auto=format&fit=crop",
    rating: 4.8
  },
  {
    id: 2,
    name: "Tropical Escape",
    duration: "7 Days",
    locations: "Bali, Maldives",
    highlights: "Beach resorts, water sports, spa treatments",
    price: "Starting at ₹25,000",
    category: "Asia",
    image: "https://images.unsplash.com/photo-1520454974749-611b7248ffdb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
    rating: 4.9
  },
  {
    id: 3,
    name: "Asian Adventure",
    duration: "14 Days",
    locations: "Kyoto, Bangkok, Singapore",
    highlights: "Historical sites, culinary tours, shopping",
    price: "Starting at ₹40,000",
    category: "Asia",
    image: "https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    rating: 4.7
  },
  {
    id: 4,
    name: "Island Getaway",
    duration: "8 Days",
    locations: "Santorini, Maui",
    highlights: "Scenic views, outdoor activities, beach relaxation",
    price: "Starting at ₹20,000",
    category: "Europe",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
    rating: 4.6
  },
  {
    id: 5,
    name: "American Road Trip",
    duration: "12 Days",
    locations: "New York, Los Angeles, Las Vegas",
    highlights: "Iconic landmarks, entertainment, national parks",
    price: "Starting at ₹50,000",
    category: "North America",
    image: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    rating: 4.5
  },
  {
    id: 6,
    name: "African Safari",
    duration: "9 Days",
    locations: "Kenya, Tanzania",
    highlights: "Wildlife viewing, cultural visits, photography",
    price: "Starting at ₹70,000",
    category: "Africa",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1468&q=80",
    rating: 4.9
  },
  {
    id: 7,
    name: "Mediterranean Cruise",
    duration: "11 Days",
    locations: "Barcelona, Nice, Naples, Athens",
    highlights: "Port cities, onboard entertainment, excursions",
    price: "Starting at ₹60,000",
    category: "Europe",
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1564&q=80",
    rating: 4.7
  },
  {
    id: 8,
    name: "South American Expedition",
    duration: "16 Days",
    locations: "Rio de Janeiro, Buenos Aires, Lima, Machu Picchu",
    highlights: "Natural wonders, historical sites, vibrant cities",
    price: "Starting at ₹90,000",
    category: "South America",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1470&auto=format&fit=crop",
    rating: 4.8
  }
]

const categories = ["All", "Europe", "Asia", "North America", "South America", "Africa"]

const Destinations = () => {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  
  const filteredDestinations = allDestinations.filter(destination => {
    const matchesCategory = activeCategory === "All" || destination.category === activeCategory
    const matchesSearch = destination.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          destination.locations.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })
  
  return (
    <div className="pt-16 bg-white">
      <PageBanner 
        title="Explore Destinations" 
        subtitle="Discover amazing places around the world"
        backgroundImage="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
      />
      
      <div className="container py-16">
        <div className="mb-8">
          <div className="mb-4">
            <input 
              type="text" 
              placeholder="Search destinations or locations..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button 
                key={category}
                className={`px-4 py-2 rounded-md border transition-colors ${
                  activeCategory === category 
                    ? 'bg-primary text-white border-primary' 
                    : 'border-primary/30 text-secondary hover:bg-primary/10'
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {filteredDestinations.map(destination => (
            <div 
              key={destination.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/90 text-primary font-semibold px-3 py-1 rounded-full text-sm">
                  <span className="text-yellow-500 mr-1">★</span> 
                  {destination.rating}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-xl text-secondary mb-2">{destination.name}</h3>
                <p className="text-gray-600 mb-1 flex items-center">
                  <svg className="w-4 h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                  </svg>
                  {destination.locations}
                </p>
                <p className="text-gray-600 mb-1 flex items-center">
                  <svg className="w-4 h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                  </svg>
                  {destination.duration}
                </p>
                <p className="text-primary font-bold mb-4">{destination.price}</p>
                <Link 
                  to={`/destinations/${destination.id}`} 
                  className="block text-center btn btn-primary"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {filteredDestinations.length === 0 && (
          <div className="bg-gray-50 rounded-xl p-8 text-center mb-12">
            <h3 className="text-xl font-bold text-secondary mb-2">No destinations found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
        
        <section className="bg-gray-50 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Can't Find Your Dream Destination?</h2>
          <p className="max-w-2xl mx-auto text-gray-600 mb-6">
            Let us create a custom travel package tailored to your specific preferences, interests, and budget.
            Our travel experts are ready to design the perfect itinerary for you.
          </p>
          <Link to="/contact" className="btn btn-primary">Request Custom Package</Link>
        </section>
      </div>
    </div>
  )
}

export default Destinations
