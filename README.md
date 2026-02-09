<div align="center">

# 🌍 Travel Agency - MERN Stack

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

A full-stack travel booking platform built with MongoDB, Express, React, and Node.js.

## ✨ Features

- Browse destinations from MongoDB database
- View detailed destination information with reviews and ratings
- Book trips with automatic price calculation
- View bookings by email search
- Contact form with database storage
- Booking status management (Pending → Confirmed → Completed/Cancelled)
- Admin contact message management
- Responsive design with Tailwind CSS v4

## 🛠️ Tech Stack

**Frontend:** React 18.2, Vite 5.1, React Router 6.22,  Tailwind CSS v4  
**Backend:** Node.js, Express 4.21, Mongoose, CORS, dotenv  
**Database:** MongoDB Atlas

## 📁 Project Structure

```
TravelAgency/
├── client/                    # Frontend React application
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Footer/
│   │   │   ├── Layout/
│   │   │   ├── Navbar/
│   │   │   ├── PageBanner/
│   │   │   └── Section/
│   │   ├── pages/            # Page components
│   │   │   ├── Home/
│   │   │   ├── About/
│   │   │   ├── Services/
│   │   │   ├── Destinations/
│   │   │   ├── DestinationDetail/
│   │   │   ├── Booking/
│   │   │   ├── MyBookings/
│   │   │   ├── Contact/
│   │   │   └── AdminContacts/
│   │   ├── services/         # API service layer
│   │   │   └── api.js
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── vite.config.js
│
├── server/                    # Backend Node.js application
│   ├── config/               # Configuration files
│   │   └── db.js            # MongoDB connection
│   ├── controllers/          # Route controllers
│   │   ├── destinationController.js
│   │   ├── bookingController.js
│   │   └── contactController.js
│   ├── models/               # Mongoose schemas
│   │   ├── Destination.js
│   │   ├── Booking.js
│   │   └── Contact.js
│   ├── routes/               # API routes
│   │   ├── destinations.js
│   │   ├── bookings.js
│   │   └── contacts.js
│   ├── utils/                # Utility functions
│   │   ├── sampleData.js
│   │   └── seedDatabase.js
│   ├── .env                  # Environment variables
│   ├── index.js              # Server entry point
│   └── package.json
│
└── README.md
```

## 🚀 Setup

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account

### Installation

**1. Install dependencies**
```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

**2. Configure environment variables**

`server/.env`:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5001
```

`client/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

**3. Seed database**
```bash
cd server
node utils/seedDatabase.js
```

**4. Run application**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

Access at: `http://localhost:5173`

## 📡 API Endpoints

### 🗺️ Destinations
- `GET /api/destinations` - Get all destinations
- `GET /api/destinations/:id` - Get destination by ID
- `GET /api/destinations/search?query=` - Search destinations
- `GET /api/destinations/filter?category=` - Filter by category

### 📅 Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### 📧 Contacts
- `GET /api/contacts` - Get all contacts
- `GET /api/contacts?status=new` - Filter by status
- `GET /api/contacts/:id` - Get contact by ID
- `POST /api/contacts` - Create new contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

---

## 💾 Database Schema

### 📍 Destination Model
```javascript
{
  name: String,
  description: String,
  country: String,
  city: String,
  price: Number,
  duration: String,
  imageUrl: String,
  gallery: [String],

  rating: Number,
  reviews: [{
    user: String,
    rating: Number,
    comment: String,
    date: Date
  }],
  highlights: [String],
  included: [String],
  excluded: [String],
  bestTimeToVisit: String,
  featured: Boolean,
  category: String
}
```

### 📅 Booking Model
```javascript
{
  destination: ObjectId (ref: Destination),
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  numberOfPeople: Number,
  travelDate: Date,
  specialRequests: String,
  status: String (pending|confirmed|cancelled|completed),
  totalPrice: Number
}
```

### 📧 Contact Model
```javascript
{
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String (new|read|replied),
  createdAt: Date
}
```

## 🎯 Usage

**Browse & Book:**
1. Go to Destinations page to view all destinations
2. Click destination for details
3. Use Booking page to select destination and submit booking
4. View bookings in "My Bookings" page (search by email)

**Admin Actions:**
1. Go to "My Bookings" to manage booking statuses
2. Go to "/admin/contacts" to view and manage contact messages

## 🎨 Status System

### Booking Statuses
- 🟡 **Pending** - Newly created booking awaiting confirmation
- 🟢 **Confirmed** - Booking approved by admin
- 🔵 **Completed** - Trip finished
- 🔴 **Cancelled** - Booking cancelled

### Contact Statuses
- 🔵 **New** - Unread message
- 🟡 **Read** - Message has been viewed
- 🟢 **Replied** - Response sent to customer

---

**Note:** This is a development project. For production use, implement authentication, authorization, and proper security measures.
