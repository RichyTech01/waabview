import axios from 'axios';
import { getItem } from '../Utils/Storage';

const baseURL = 'https://api.waabot.com/api/v1'; 

const axiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      const accessToken = await getItem('accessToken');
      if (accessToken) {
        config.headers['Authorization'] = `Bearer ${accessToken}`;
      }
    } catch (error) {
      console.error('Error retrieving access token:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);


axiosInstance.interceptors.response.use(
  (response) => {
      // response.data
      return response?.data;
  }, // Pass through successful responses
  (error) => {
      if (error.response) {
          const errorData = error.response?.data;
          throw new Error(JSON.stringify(errorData?.message || errorData));
      } else {
          throw new Error(error.message || error.errors[0]);
      }
  }
);

export default axiosInstance;