import WaabotError from '../../Errors/WaabotError';
import axiosInstance from '../Api';
import { setItem } from '../../Utils/Storage';


const ApiLogin = async ({ email, password }) => {
  try {
    const response = await axiosInstance.post('/sessions', {
      email,
      password,
    });

    const {accessToken, refreshToken } = response.data; 


    await setItem('accessToken', accessToken);
    await setItem('refreshToken', refreshToken);

    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw new WaabotError('Login failed');
  }
};

export default ApiLogin;
