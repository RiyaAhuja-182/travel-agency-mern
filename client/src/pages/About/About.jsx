import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner/PageBanner'

const teamMembers = [
  {
    id: 1,
    name: "Alex Thompson",
    role: "Founder & CEO",
    bio: "With over 20 years in the travel industry, Alex founded Travel Agency with a vision to create personalized travel experiences that transform lives.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Head of Destinations",
    bio: "Priya has visited over 60 countries across 6 continents. She leads our destination research team and ensures we offer only the most exceptional experiences.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
  },
  {
    id: 3,
    name: "Miguel Rodriguez",
    role: "Customer Experience Director",
    bio: "Miguel is passionate about creating seamless journeys for our clients, from the first inquiry to the moment they return home with unforgettable memories.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  },
  {
    id: 4,
    name: "Sarah Johnson",
    role: "Head of Partnerships",
    bio: "Sarah builds and maintains relationships with our premium partners worldwide, securing exclusive deals and unique experiences for our clients.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=761&q=80"
  }
]

const About = () => {
  return (
    <div className="pt-16">
      <PageBanner 
        title="About Us" 
        subtitle="Our story, mission, and the team behind your extraordinary journeys"
        backgroundImage="https://images.unsplash.com/photo-1526488469468-1e084e6eeef7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1473&q=80"
      />
      
      <div className="container py-16">
        <section className="mb-20">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-secondary mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Travel Agency was founded in 2010 with a simple yet powerful mission: to transform the way people experience the world. 
                What began as a small office with just three passionate travel enthusiasts has grown into a respected name in the industry, 
                known for creating meaningful, authentic travel experiences that connect people with destinations on a deeper level.
              </p>
              <p className="text-gray-600 mb-4">
                Over the years, we've helped thousands of travelers discover new cultures, create lasting memories, and return home with 
                stories to share for a lifetime. Our dedication to personalized service, attention to detail, and genuine passion for 
                travel sets us apart in an increasingly digital and impersonal world.
              </p>
              <p className="text-gray-600">
                Today, with a team of expert travel consultants and local partners across the globe, we continue to craft journeys that inspire, 
                educate, and transform – staying true to our founding principles while embracing innovation and sustainability.
              </p>
            </div>
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1497215842964-222b430dc094?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                alt="Travel Agency office" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </section>
        
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-secondary mb-10 text-center">Our Mission & Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl mb-4 text-center">🌎</div>
              <h3 className="text-xl font-bold text-primary mb-3 text-center">Authentic Experiences</h3>
              <p className="text-gray-600 text-center">We believe travel should be meaningful and transformative, going beyond tourist attractions to create genuine connections with places and people.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl mb-4 text-center">🤝</div>
              <h3 className="text-xl font-bold text-primary mb-3 text-center">Personal Touch</h3>
              <p className="text-gray-600 text-center">Every journey we design is as unique as the traveler embarking on it, with personalized attention from real travel experts who care.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl mb-4 text-center">♻️</div>
              <h3 className="text-xl font-bold text-primary mb-3 text-center">Responsible Travel</h3>
              <p className="text-gray-600 text-center">We are committed to sustainable practices that respect local communities, preserve cultural heritage, and protect the environment.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl mb-4 text-center">💫</div>
              <h3 className="text-xl font-bold text-primary mb-3 text-center">Excellence</h3>
              <p className="text-gray-600 text-center">We strive for perfection in every detail, from the first consultation to the final moments of your journey and beyond.</p>
            </div>
          </div>
        </section>
        
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-secondary mb-4 text-center">Meet Our Team</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-center mb-10">
            Our dedicated team of travel experts brings diverse backgrounds, extensive global experience, and a shared passion for creating extraordinary journeys.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map(member => (
              <div 
                key={member.id} 
                className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-secondary mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-secondary mb-10 text-center">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl relative">
              <div className="text-8xl text-primary/10 absolute top-3 left-3 leading-none font-serif">"</div>
              <div className="relative">
                <p className="text-gray-600 italic mb-6">
                  "Travel Agency transformed our family vacation into an adventure we'll never forget. The personalized itinerary perfectly balanced activities for our children and relaxation for us parents."
                </p>
                <div className="text-right">
                  <p className="font-bold">- The Williams Family</p>
                  <p className="text-gray-500">European Adventure, 2023</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl relative">
              <div className="text-8xl text-primary/10 absolute top-3 left-3 leading-none font-serif">"</div>
              <div className="relative">
                <p className="text-gray-600 italic mb-6">
                  "As frequent travelers, we've worked with many agencies, but none match the level of service, knowledge, and attention to detail that Travel Agency provides. They're truly in a league of their own."
                </p>
                <div className="text-right">
                  <p className="font-bold">- James & Emma Chen</p>
                  <p className="text-gray-500">World Tour, 2022</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-xl relative">
              <div className="text-8xl text-primary/10 absolute top-3 left-3 leading-none font-serif">"</div>
              <div className="relative">
                <p className="text-gray-600 italic mb-6">
                  "When our flight was cancelled due to weather, Travel Agency arranged alternative transportation within an hour. Their 24/7 support gave us peace of mind throughout our journey."
                </p>
                <div className="text-right">
                  <p className="font-bold">- Sophia Rodriguez</p>
                  <p className="text-gray-500">Southeast Asia Explorer, 2023</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className="bg-gray-50 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-4">Start Your Journey With Us</h2>
          <p className="text-xl text-gray-600 mb-8">Let our expert team craft the perfect travel experience for you.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            <Link to="/destinations" className="btn btn-secondary">Browse Destinations</Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
