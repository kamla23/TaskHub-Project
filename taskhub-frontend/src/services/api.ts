import axios from 'axios';

// Ekdum simple relative routing, taki Next.js Proxy engine kaam kare
const API = axios.create({
  baseURL: '/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;