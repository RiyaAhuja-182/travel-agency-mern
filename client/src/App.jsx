import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Services from './pages/Services/Services'
import Destinations from './pages/Destinations/Destinations'
import DestinationDetail from './pages/DestinationDetail/DestinationDetail'
import Contact from './pages/Contact/Contact'
import About from './pages/About/About'
import Booking from './pages/Booking/Booking'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/:id" element={<DestinationDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </Layout>
  )
}

export default App
