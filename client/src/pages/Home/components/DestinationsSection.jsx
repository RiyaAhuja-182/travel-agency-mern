import { Link } from 'react-router-dom'

const destinations = [
  {
    id: 1,
    name: "Essential Europe",
    duration: "10 Days",
    locations: "Paris, Rome, Berlin",
    highlights: "City tours, cultural experiences",
    price: "Starting at ₹80,000"
  },
  {
    id: 2,
    name: "Tropical Escape",
    duration: "7 Days",
    locations: "Bali, Maldives",
    highlights: "Beach resorts, water sports",
    price: "Starting at ₹25,000"
  },
  {
    id: 3,
    name: "Asian Adventure",
    duration: "14 Days",
    locations: "Kyoto, Bangkok, Singapore",
    highlights: "Historical sites, culinary tours",
    price: "Starting at ₹40,000"
  },
  {
    id: 4,
    name: "Island Getaway",
    duration: "8 Days",
    locations: "Santorini, Maui",
    highlights: "Scenic views, outdoor activities",
    price: "Starting at ₹20,000"
  },
  {
    id: 5,
    name: "American Road Trip",
    duration: "12 Days",
    locations: "New York, Los Angeles, Las Vegas",
    highlights: "Iconic landmarks, entertainment",
    price: "Starting at ₹50,000"
  }
]

const DestinationsSection = () => {
  return (
    <section className="py-16" id="destinations">
      <div className="container">
        <h2 className="text-3xl font-bold text-secondary mb-10 text-center">Top Destinations</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse mb-8">
            <thead>
              <tr className="border-b border-secondary-light/30">
                <th className="py-3 px-4 text-left bg-gray-50 text-secondary font-semibold">Package Name</th>
                <th className="py-3 px-4 text-left bg-gray-50 text-secondary font-semibold">Duration</th>
                <th className="py-3 px-4 text-left bg-gray-50 text-secondary font-semibold">Destinations Included</th>
                <th className="py-3 px-4 text-left bg-gray-50 text-secondary font-semibold">Highlights</th>
                <th className="py-3 px-4 text-left bg-gray-50 text-secondary font-semibold">Price</th>
                <th className="py-3 px-4 text-left bg-gray-50 text-secondary font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((destination, index) => (
                <tr 
                  key={destination.id}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                >
                  <td className="py-3 px-4 font-medium">{destination.name}</td>
                  <td className="py-3 px-4">{destination.duration}</td>
                  <td className="py-3 px-4">{destination.locations}</td>
                  <td className="py-3 px-4">{destination.highlights}</td>
                  <td className="py-3 px-4 text-primary font-medium">{destination.price}</td>
                  <td className="py-3 px-4">
                    <Link 
                      to={`/destinations/${destination.id}`} 
                      className="inline-block px-3 py-1 bg-primary text-white text-sm rounded hover:bg-primary-dark transition-colors"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-center">
          <Link to="/destinations" className="btn btn-primary">View All Destinations</Link>
        </div>
      </div>
    </section>
  )
}

export default DestinationsSection
