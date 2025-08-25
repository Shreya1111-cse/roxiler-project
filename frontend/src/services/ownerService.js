import axios from 'axios';

const API_URL = 'http://localhost:3001/api/owner/';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return { headers: { 'x-auth-token': token } };
};

const getDashboardData = () => {
  return axios.get(API_URL + 'dashboard', getAuthHeaders());
};

const ownerService = {
  getDashboardData,
};

export default ownerService;