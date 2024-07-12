import WaabotError from '../../Errors/WaabotError';
import axiosInstance from '../Api';
import { storeTokens } from '../../Utils/Storage';


const ApiLogin = async ({ email, password }) => {
  try {
    const response = await axiosInstance.post('/sessions', {
      email,
      password,
    });

    console.log('Response Data:', response);

    const { accessToken, refreshToken } = response;

    await storeTokens( accessToken, refreshToken);

    return response;

  } catch (error) {
    let errorMessage = 'Login failed';

    if (error.response) {
      console.error('Error Response:', error.response.data); 
    } else {
      console.error('Error:', error.message); 
    }

    throw new WaabotError(errorMessage);
  }
};

export default ApiLogin;
