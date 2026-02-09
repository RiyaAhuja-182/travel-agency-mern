import { Link } from 'react-router-dom'

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: "Customized Travel Packages",
      icon: "https://api.iconify.design/mdi:package-variant.svg?color=%233b82f6&width=64&height=64",
      description: "We craft personalized experiences tailored to your preferences and budget.",
      items: ["Personalized Itineraries", "Expert Planning", "Exclusive Deals"]
    },
    {
      id: 2,
      title: "Top Destinations",
      icon: "https://api.iconify.design/mdi:map-marker.svg?color=%233b82f6&width=64&height=64", 
      description: "Explore our curated selection of breathtaking locations around the world.",
      items: ["Global Reach", "Unique Experiences", "Comprehensive Guides"]
    },
    {
      id: 3,
      title: "24/7 Customer Support",
      icon: "https://api.iconify.design/mdi:headset.svg?color=%233b82f6&width=64&height=64",
      description: "Our dedicated team is always available to assist with any travel needs.",
      items: ["24/7 Assistance", "Travel Insurance", "Easy Booking"]
    }
  ];

  return (
    <section className="py-16 bg-gray-50" id="services">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary mb-4">What We Offer</h2>
          <p className="max-w-3xl mx-auto text-gray-600">
            At Travel Agency, we provide personalized travel packages tailored to your
            preferences and budget, ensuring your dream vacation becomes a reality.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.id} className="bg-white p-6 rounded-xl shadow-sm border border-secondary-light/30 hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4">
                <img src={service.icon} alt={service.title} className="w-16 h-16" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 mb-4 text-center">{service.description}</p>
              <ul className="space-y-3 mb-6">
                {service.items.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="text-center">
                <Link to={service.id === 1 ? "/services" : service.id === 2 ? "/destinations" : "/contact"} className="btn btn-primary">
                  {service.id === 1 ? "Learn More" : service.id === 2 ? "Explore Destinations" : "Get Support"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
