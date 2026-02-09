import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="pt-20 pb-12 md:min-h-screen flex items-center bg-gradient-to-br from-white to-gray-100">
      <div className="container">
        <div className="flex flex-wrap items-center">
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <div className="text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <div className="w-48 h-48 relative mx-auto lg:mx-0 mb-6 overflow-hidden rounded-full">
                <img 
                  src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                  alt="Travel Agency Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
                Welcome to Travel Agency
              </h1>
              <p className="text-gray-700 mb-8 text-lg">
                We specialize in crafting personalized travel experiences to the world's
                most captivating destinations. Whether you're seeking adventure, relaxation, or cultural
                immersion, our expert team is dedicated to making your dream vacation a reality.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/booking" className="btn btn-primary text-base px-6 py-3">
                  Book Your Trip
                </Link>
                <Link to="/destinations" className="btn btn-secondary text-base px-6 py-3">
                  Explore Destinations
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4">
            <div className="relative">
              <div className="absolute -top-4 -left-4 bg-secondary-light/20 w-full h-full rounded-lg"></div>
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Beautiful destination" 
                className="relative rounded-lg shadow-lg w-full max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
