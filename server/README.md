# Travel Agency API

## Backend Implementation with MongoDB

This is the backend API for the Travel Agency application built with Node.js, Express, and MongoDB.

## Features

- RESTful API endpoints for destinations, bookings, and contacts
- MongoDB database with Mongoose ODM
- CRUD operations for all resources
- Input validation and error handling
- Search and filter functionality for destinations
- Review and rating system for destinations
- Booking management with automatic price calculation

## Environment Variables

Create a `.env` file in the server directory with:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travelagency
NODE_ENV=development
```

For MongoDB Atlas (cloud), use:
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/travelagency
```

## Installation

```bash
cd server
npm install
```

## Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Destinations
- `GET /api/destinations` - Get all destinations (supports filters: featured, category, search)
- `GET /api/destinations/:id` - Get single destination
- `POST /api/destinations` - Create new destination
- `PUT /api/destinations/:id` - Update destination
- `DELETE /api/destinations/:id` - Delete destination
- `POST /api/destinations/:id/reviews` - Add review to destination

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

### Contacts
- `GET /api/contacts` - Get all contact messages (supports filter: status)
- `GET /api/contacts/:id` - Get single contact message
- `POST /api/contacts` - Create new contact message
- `PUT /api/contacts/:id` - Update contact status
- `DELETE /api/contacts/:id` - Delete contact message

## Database Models

### Destination
- name, description, country, city, price, duration
- imageUrl, gallery, rating, reviews
- highlights, included, excluded
- featured, category, bestTimeToVisit

### Booking
- destination (ref), firstName, lastName, email, phone
- numberOfPeople, travelDate, specialRequests
- status (pending, confirmed, cancelled, completed)
- totalPrice (auto-calculated)

### Contact
- name, email, subject, message
- status (new, read, replied)

## MongoDB Setup

### Local MongoDB
1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/travelagency`

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string and update `.env`

## Testing the API

You can test the API using:
- Postman
- Thunder Client (VS Code extension)
- cURL commands

Example: Create a destination
```bash
curl -X POST http://localhost:5000/api/destinations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bali Paradise",
    "description": "Beautiful tropical island",
    "country": "Indonesia",
    "city": "Bali",
    "price": 1200,
    "duration": "7 days",
    "imageUrl": "https://example.com/bali.jpg"
  }'
```
