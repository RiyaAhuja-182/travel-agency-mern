const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// Destinations API
export const destinationsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/destinations${queryString ? `?${queryString}` : ''}`);
  },
  
  getById: (id) => apiCall(`/destinations/${id}`),
  
  create: (data) => apiCall('/destinations', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  update: (id, data) => apiCall(`/destinations/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  delete: (id) => apiCall(`/destinations/${id}`, {
    method: 'DELETE',
  }),
  
  addReview: (id, reviewData) => apiCall(`/destinations/${id}/reviews`, {
    method: 'POST',
    body: JSON.stringify(reviewData),
  }),
};

// Bookings API
export const bookingsAPI = {
  getAll: () => apiCall('/bookings'),
  
  getById: (id) => apiCall(`/bookings/${id}`),
  
  create: (data) => apiCall('/bookings', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  update: (id, data) => apiCall(`/bookings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  delete: (id) => apiCall(`/bookings/${id}`, {
    method: 'DELETE',
  }),
};

// Contacts API
export const contactsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/contacts${queryString ? `?${queryString}` : ''}`);
  },
  
  getById: (id) => apiCall(`/contacts/${id}`),
  
  create: (data) => apiCall('/contacts', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  update: (id, data) => apiCall(`/contacts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  delete: (id) => apiCall(`/contacts/${id}`, {
    method: 'DELETE',
  }),
};

export default {
  destinations: destinationsAPI,
  bookings: bookingsAPI,
  contacts: contactsAPI,
};
