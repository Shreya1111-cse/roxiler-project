import axios from 'axios';

const API_URL = 'http://localhost:3001/api/admin/';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { 'x-auth-token': token } };
};

const getDashboardStats = () => {
  return axios.get(API_URL + 'dashboard', getAuthHeaders());
};

const getAllUsers = () => {
  return axios.get(API_URL + 'users', getAuthHeaders());
};

const getAllStores = () => {
  return axios.get(API_URL + 'stores', getAuthHeaders());
};

const createUser = (userData) => {
  return axios.post(API_URL + 'users', userData, getAuthHeaders());
};



// NEW FUNCTION
const createStore = (storeData) => {
  return axios.post(API_URL + 'stores', storeData, getAuthHeaders());
};

const adminService = {
  getDashboardStats,
  getAllUsers,
  getAllStores,
  createUser,
  createStore, // EXPORT NEW FUNCTION
};

export default adminService;

