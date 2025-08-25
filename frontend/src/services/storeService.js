import axios from 'axios';

const API_URL = 'http://localhost:3001/api/stores/';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { 'x-auth-token': token } };
};

const getAllStores = () => {
  return axios.get(API_URL, getAuthHeaders());
};

// NEW FUNCTION to submit a rating
const submitRating = (storeId, rating) => {
  return axios.post(`${API_URL}${storeId}/rate`, { rating }, getAuthHeaders());
};

// NEW FUNCTION to get a single store
const getStoreById = (storeId) => {
  return axios.get(`${API_URL}${storeId}`, getAuthHeaders());
};

const storeService = {
  getAllStores,
  submitRating,
  getStoreById, // Export the new function
};

export default storeService;