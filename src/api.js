// src/api.js
import axios from 'axios';

const API = axios.create({
  // baseURL: 'https://gess-candidate-backend-3.onrender.com/api/clients',
  baseURL: 'http://localhost:5000/api/clients', // For local development
});

export default API;
