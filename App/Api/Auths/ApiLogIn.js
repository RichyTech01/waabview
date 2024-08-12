import axiosInstance from '../Api';
import { storeTokens } from '../../Utils/Storage';


export const ApiLogin = async ({ email, password }) => {
  
  try {
    const response = await axiosInstance.post('/sessions', {
      email,
      password,
    });

    const { accessToken, refreshToken, sessionId } = response.data; 

    await storeTokens(accessToken, refreshToken,sessionId ); 

    return response.data; 

  } catch (error) {
    let errorMessage = 'Login failed';

    if (error.response) {
      console.error('Error Response:', error.response.data);
    } else {
      console.error('Error:', error.message); 
    }

    throw new Error(errorMessage); 
  }
};
