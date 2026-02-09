import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner/PageBanner'

const destinations = [
  {
    id: 1,
    name: "Essential Europe",
    duration: "10 Days",
    locations: "Paris, Rome, Berlin",
    highlights: "City tours, cultural experiences, historical sites",
    price: "Starting at ₹80,000",
    category: "Europe",
    image: "https://images.unsplash.com/photo-1493707553966-283afac8c358?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    rating: 4.8,
    description: "Experience the best of Europe with our comprehensive tour. Visit iconic landmarks in Paris like the Eiffel Tower and Louvre, explore ancient ruins in Rome including the Colosseum and Roman Forum, and discover the rich history of Berlin at the Brandenburg Gate and Berlin Wall Memorial. Enjoy guided tours with local experts, savor authentic cuisine, and immerse yourself in the diverse cultures of these magnificent European capitals.",
    itinerary: [
      { day: 1, title: "Arrival in Paris", details: "Welcome reception and hotel check-in. Evening Seine River cruise." },
      { day: 2, title: "Paris Exploration", details: "Visit Eiffel Tower, Notre Dame Cathedral, and Louvre Museum." },
      { day: 3, title: "Paris to Rome", details: "Morning flight to Rome. Afternoon orientation walk." },
      { day: 4, title: "Ancient Rome", details: "Full-day tour of Colosseum, Roman Forum, and Palatine Hill." },
      { day: 5, title: "Vatican City", details: "Visit St. Peter's Basilica and Vatican Museums." },
      { day: 6, title: "Rome to Berlin", details: "Morning flight to Berlin. Evening welcome dinner." },
      { day: 7, title: "Berlin History", details: "Visit Berlin Wall, Checkpoint Charlie, and Brandenburg Gate." },
      { day: 8, title: "Berlin Museums", details: "Explore Museum Island and Pergamon Museum." },
      { day: 9, title: "Berlin Free Day", details: "Optional activities or self-guided exploration." },
      { day: 10, title: "Departure", details: "Transfer to airport for return flight." }
    ],
    included: [
      "All accommodations in 4-star hotels",
      "Daily breakfast and select meals",
      "Internal flights between destinations",
      "Private airport transfers",
      "Guided tours with local experts",
      "Entrance fees to all attractions in the itinerary",
      "24/7 support from our local representatives"
    ],
    images: [
      "https://images.unsplash.com/photo-1495562569060-2eec283d3391?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
      "https://images.unsplash.com/photo-1499678329028-101435549a4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1996&q=80",
      "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80"
    ]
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
    rating: 4.9,
    description: "Indulge in the ultimate tropical getaway across two of Asia's most stunning island destinations. Begin in Bali, Indonesia's paradise island, where you'll explore ancient temples, lush rice terraces, and vibrant cultural villages. Then, fly to the Maldives for a luxurious overwater villa experience with crystal-clear waters, world-class snorkeling, and unparalleled relaxation. This journey perfectly balances cultural immersion with beachside luxury.",
    itinerary: [
      { day: 1, title: "Arrival in Bali", details: "Airport pickup, resort check-in. Welcome dinner on the beach." },
      { day: 2, title: "Ubud Cultural Tour", details: "Visit sacred temples, traditional villages, and rice terraces." },
      { day: 3, title: "Bali Beach Day", details: "Free time for water activities or spa treatments." },
      { day: 4, title: "Bali to Maldives", details: "Morning flight to Male, speedboat transfer to resort." },
      { day: 5, title: "Maldives Snorkeling", details: "Guided reef exploration and marine life encounters." },
      { day: 6, title: "Island Relaxation", details: "Free day for water sports or relaxation." },
      { day: 7, title: "Departure", details: "Transfer to airport for return flight." }
    ],
    included: [
      "Luxury accommodations including overwater villa in Maldives",
      "Daily breakfast and select meals",
      "Flight between Bali and Maldives",
      "All transfers between airports and hotels",
      "Selected water sports activities",
      "One complimentary spa treatment per person",
      "24/7 concierge service"
    ],
    images: [
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1365&q=80",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1633&q=80"
    ]
  }
  // Add more destinations as needed
]

const DestinationDetail = () => {
  const { id } = useParams()
  const [destination, setDestination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  
  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      const found = destinations.find(dest => dest.id === parseInt(id))
      setDestination(found)
      setLoading(false)
    }, 500)
  }, [id])
  
  if (loading) {
    return (
      <div className="pt-16 flex items-center justify-center h-screen">
        <div className="inline-block w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
        <p className="text-gray-600 ml-4">Loading destination information...</p>
      </div>
    )
  }
  
  if (!destination) {
    return (
      <div className="pt-16 container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-secondary mb-4">Destination Not Found</h2>
        <p className="text-gray-600 mb-8">We couldn't find the destination you're looking for.</p>
        <Link to="/destinations" className="btn btn-primary">Browse All Destinations</Link>
      </div>
    )
  }
  
  return (
    <div className="pt-16 bg-white">
      {/* Hero Banner */}
      <div 
        className="h-[500px] bg-cover bg-center relative flex items-end" 
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('${destination.image}')` }}
      >
        <div className="container mx-auto px-4 py-8 text-white relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{destination.name}</h1>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center">
              <i className="fas fa-map-marker-alt mr-2"></i> 
              {destination.locations}
            </div>
            <div className="flex items-center">
              <i className="fas fa-calendar mr-2"></i> 
              {destination.duration}
            </div>
            <div className="flex items-center text-yellow-300">
              <i className="fas fa-star mr-2"></i> 
              {destination.rating}/5
            </div>
            <div className="font-bold">
              {destination.price}
            </div>
          </div>
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      </div>
      
      {/* Tab Navigation */}
      <div className="bg-white border-b sticky top-16 z-30">
        <div className="container mx-auto px-4 flex overflow-x-auto">
          <button 
            className={`px-6 py-4 font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === 'overview' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          
          <button 
            className={`px-6 py-4 font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === 'itinerary' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('itinerary')}
          >
            Itinerary
          </button>
          
          <button 
            className={`px-6 py-4 font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === 'inclusions' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('inclusions')}
          >
            What's Included
          </button>
          
          <button 
            className={`px-6 py-4 font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === 'gallery' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => setActiveTab('gallery')}
          >
            Gallery
          </button>
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-6">About This Trip</h2>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-primary mb-2">Highlights</h3>
              <p className="text-gray-700">{destination.highlights}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{destination.description}</p>
            </div>
          </div>
        )}
        
        {activeTab === 'itinerary' && (
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-6">Day by Day Itinerary</h2>
            <div className="space-y-6">
              {destination.itinerary.map(day => (
                <div key={day.day} className="flex border-l-4 border-primary pl-4">
                  <div className="w-16 font-bold text-primary">Day {day.day}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-secondary mb-1">{day.title}</h3>
                    <p className="text-gray-600">{day.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'inclusions' && (
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-6">What's Included</h2>
            <ul className="space-y-3">
              {destination.included.map((item, index) => (
                <li key={index} className="flex items-start">
                  <i className="fas fa-check text-primary mr-2 mt-1"></i>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {activeTab === 'gallery' && (
          <div>
            <h2 className="text-2xl font-bold text-secondary mb-6">Photo Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {destination.images.map((image, index) => (
                <div className="rounded-lg overflow-hidden shadow-md h-48" key={index}>
                  <img 
                    src={image}
                    alt={`${destination.name} - Gallery image ${index + 1}`}
                    className="w-full h-full object-cover transition-transform hover:scale-110 duration-500" 
                  />
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-secondary mb-4">Ready to Book This Trip?</h2>
          <p className="text-gray-600 mb-6">Secure your spot on this amazing journey today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to={`/booking?destination=${destination.id}`} className="btn btn-primary">Book Now</Link>
            <Link to="/contact" className="btn btn-secondary">Ask a Question</Link>
          </div>
        </div>
        
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-secondary mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destinations.filter(dest => dest.id !== destination.id)
              .slice(0, 3)
              .map(dest => (
                <div className="card" key={dest.id}>
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={dest.image} 
                      alt={dest.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 text-primary font-semibold px-3 py-1 rounded-full text-sm">
                      <span className="text-yellow-500 mr-1">★</span> 
                      {dest.rating}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-xl text-secondary mb-2">{dest.name}</h3>
                    <p className="text-gray-600 mb-1">
                      <i className="fas fa-map-marker-alt mr-1 text-primary"></i>
                      {dest.locations}
                    </p>
                    <p className="text-gray-600 mb-1">
                      <i className="fas fa-calendar mr-1 text-primary"></i>
                      {dest.duration}
                    </p>
                    <p className="text-primary font-bold mb-4">{dest.price}</p>
                    <Link to={`/destinations/${dest.id}`} className="block text-center btn btn-primary">View Details</Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DestinationDetail
