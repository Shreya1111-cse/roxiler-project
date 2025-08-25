import axios from 'axios';

const API_URL = 'http://localhost:3001/api/auth/';

const signup = (userData) => {
  return axios.post(API_URL + 'signup', userData);
};

const login = (email, password) => {
  return axios.post(API_URL + 'login', { email, password });
};

// This function sends the new password along with the user's auth token
const updatePassword = (password) => {
  const token = localStorage.getItem('token');
  const config = {
    headers: {
      'x-auth-token': token,
    },
  };
  return axios.put(API_URL + 'password', { password }, config);
};


const authService = {
  signup,
  login,
  updatePassword, // Export the new function
};

export default authService;