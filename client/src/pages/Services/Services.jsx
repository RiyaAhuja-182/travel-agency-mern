import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner/PageBanner'

const services = [
  {
    id: 1,
    title: "Customized Travel Packages",
    description: "We craft personalized travel experiences based on your preferences, interests, and budget. Our expert planners work with you to design the perfect itinerary.",
    features: [
      "Personalized Itineraries",
      "Flexible Scheduling",
      "Curated Experiences",
      "Budget-Friendly Options",
      "Premium Upgrades Available"
    ],
    icon: "🧳"
  },
  {
    id: 2,
    title: "Flight Bookings",
    description: "Access to the best deals on flights worldwide. We partner with major airlines to provide competitive prices, flexible booking options, and premium service.",
    features: [
      "Competitive Rates",
      "Flexible Booking Options",
      "Premium Class Upgrades",
      "Group Booking Discounts",
      "Loyalty Program Benefits"
    ],
    icon: "✈️"
  },
  {
    id: 3,
    title: "Hotel Reservations",
    description: "From boutique stays to luxury resorts, we have partnerships with accommodations worldwide to ensure comfortable and memorable stays at competitive prices.",
    features: [
      "Curated Selection of Properties",
      "Best Rate Guarantee",
      "Free Upgrades When Available",
      "Special Amenities",
      "Extended Stay Discounts"
    ],
    icon: "🏨"
  },
  {
    id: 4,
    title: "Transportation Services",
    description: "We arrange seamless transportation at your destination, including private transfers, car rentals, and local transportation passes.",
    features: [
      "Airport Transfers",
      "Private Car Services",
      "Vehicle Rentals",
      "Public Transport Cards",
      "Chauffeur Services"
    ],
    icon: "🚗"
  },
  {
    id: 5,
    title: "Guided Tours",
    description: "Experience destinations with knowledgeable local guides who provide insights into culture, history, and hidden gems not found in guidebooks.",
    features: [
      "Small Group Tours",
      "Private Guide Options",
      "Special Interest Tours",
      "Skip-the-Line Access",
      "Multilingual Guides"
    ],
    icon: "🧭"
  },
  {
    id: 6,
    title: "Travel Insurance",
    description: "Protect your journey with comprehensive travel insurance options covering trip cancellations, medical emergencies, lost luggage, and more.",
    features: [
      "Emergency Medical Coverage",
      "Trip Cancellation Protection",
      "Lost Baggage Coverage",
      "24/7 Emergency Assistance",
      "COVID-19 Coverage Options"
    ],
    icon: "🛡️"
  }
]

const Services = () => {
  return (
    <div className="pt-16">
      <PageBanner 
        title="Our Services" 
        subtitle="Comprehensive travel solutions tailored to your needs"
        backgroundImage="https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
      />
      
      <div className="container py-16">
        <section className="mb-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4">What We Offer</h2>
            <p className="text-gray-600">
              At Travel Agency, we provide a comprehensive range of services designed to make your travel experience seamless and memorable.
              From personalized itineraries to 24/7 support, we take care of every detail so you can focus on creating lasting memories.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(service => (
              <div 
                key={service.id} 
                className="border border-gray-200 rounded-xl p-6 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="text-4xl text-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-secondary mb-3 text-center">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div>
                  <h4 className="text-primary font-medium mb-3">Features</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 mr-2 text-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <section className="bg-gray-50 rounded-xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Need Something Special?</h2>
            <p className="text-gray-600 mb-8">
              Can't find what you're looking for? We specialize in creating custom travel solutions tailored to your 
              specific needs. Contact our team to discuss your unique requirements and let us create the perfect travel 
              experience for you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <Link to="/booking" className="btn btn-secondary">Book Now</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Services
