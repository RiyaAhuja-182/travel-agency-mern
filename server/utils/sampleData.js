// Sample data to seed the database
const sampleDestinations = [
  {
    name: "Bali Paradise",
    description: "Experience the magic of Bali with its stunning beaches, ancient temples, and vibrant culture. Explore rice terraces, enjoy world-class surfing, and indulge in delicious Balinese cuisine. Perfect for both adventure seekers and those looking to relax in tropical paradise.",
    shortDescription: "Tropical paradise with beaches and temples",
    country: "Indonesia",
    city: "Bali",
    price: 45000,
    duration: "7 days",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.8,
    highlights: [
      "Visit ancient Uluwatu Temple",
      "Explore Ubud Monkey Forest",
      "Relax on Seminyak Beach",
      "Watch traditional Kecak dance"
    ],
    included: ["Hotel accommodation", "Airport transfers", "Guided tours", "Breakfast daily"],
    excluded: ["International flights", "Travel insurance", "Personal expenses"],
    bestTimeToVisit: "April to October",
    featured: true,
    category: "beach"
  },
  {
    name: "Swiss Alps Adventure",
    description: "Discover the breathtaking beauty of the Swiss Alps with snow-capped peaks, pristine lakes, and charming mountain villages. Enjoy skiing, hiking, and experiencing Swiss hospitality at its finest.",
    shortDescription: "Mountain adventure in the Swiss Alps",
    country: "Switzerland",
    city: "Interlaken",
    price: 85000,
    duration: "10 days",
    imageUrl: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    rating: 4.9,
    highlights: [
      "Jungfraujoch - Top of Europe",
      "Scenic train rides",
      "Skiing and snowboarding",
      "Swiss chocolate tour"
    ],
    included: ["Luxury hotel stays", "Swiss Travel Pass", "Guided mountain tours", "Meals"],
    excluded: ["International flights", "Ski equipment rental", "Travel insurance"],
    bestTimeToVisit: "December to March (skiing), June to September (hiking)",
    featured: true,
    category: "mountain"
  },
  {
    name: "Tokyo Explorer",
    description: "Immerse yourself in the perfect blend of tradition and modernity in Tokyo. From ancient temples to futuristic skyscrapers, experience Japanese culture, cuisine, and hospitality.",
    shortDescription: "Modern meets traditional in Japan",
    country: "Japan",
    city: "Tokyo",
    price: 65000,
    duration: "8 days",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    rating: 4.7,
    highlights: [
      "Visit Senso-ji Temple",
      "Explore Shibuya crossing",
      "Experience tea ceremony",
      "Day trip to Mount Fuji"
    ],
    included: ["Hotel accommodation", "JR Pass", "Guided city tour", "Some meals"],
    excluded: ["International flights", "Travel insurance", "Most meals"],
    bestTimeToVisit: "March to May, September to November",
    featured: true,
    category: "city"
  },
  {
    name: "Santorini Dreams",
    description: "Experience the iconic white-washed buildings and blue-domed churches of Santorini. Watch stunning sunsets, explore ancient ruins, and indulge in Mediterranean cuisine.",
    shortDescription: "Romantic Greek island getaway",
    country: "Greece",
    city: "Santorini",
    price: 55000,
    duration: "6 days",
    imageUrl: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    rating: 4.8,
    highlights: [
      "Watch sunset in Oia",
      "Visit Red Beach",
      "Wine tasting tour",
      "Ancient Akrotiri ruins"
    ],
    included: ["Cave hotel accommodation", "Airport transfers", "Sunset cruise", "Breakfast"],
    excluded: ["International flights", "Lunch and dinner", "Travel insurance"],
    bestTimeToVisit: "April to November",
    featured: false,
    category: "beach"
  },
  {
    name: "Dubai Luxury",
    description: "Experience the ultimate luxury in Dubai with world-class shopping, stunning architecture, and desert adventures. From the Burj Khalifa to gold souks, Dubai offers unforgettable experiences.",
    shortDescription: "Luxury and adventure in the desert",
    country: "UAE",
    city: "Dubai",
    price: 70000,
    duration: "5 days",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    rating: 4.6,
    highlights: [
      "Burj Khalifa visit",
      "Desert safari with BBQ",
      "Dubai Mall shopping",
      "Palm Jumeirah tour"
    ],
    included: ["5-star hotel", "Airport transfers", "Desert safari", "City tour"],
    excluded: ["International flights", "Meals", "Attraction tickets"],
    bestTimeToVisit: "November to March",
    featured: false,
    category: "city"
  },
  {
    name: "African Safari",
    description: "Embark on an unforgettable wildlife adventure in Kenya. Witness the Great Migration, spot the Big Five, and experience the raw beauty of African wilderness.",
    shortDescription: "Wildlife adventure in Africa",
    country: "Kenya",
    city: "Nairobi",
    price: 95000,
    duration: "9 days",
    imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    rating: 4.9,
    highlights: [
      "Masai Mara game drives",
      "Hot air balloon safari",
      "Visit Maasai village",
      "See the Big Five"
    ],
    included: ["Safari lodge accommodation", "All game drives", "Park fees", "Full board meals"],
    excluded: ["International flights", "Travel insurance", "Tips for guides"],
    bestTimeToVisit: "July to October (Great Migration)",
    featured: true,
    category: "wildlife"
  }
];

module.exports = sampleDestinations;
