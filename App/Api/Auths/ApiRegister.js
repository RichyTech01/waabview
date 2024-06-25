import WaabotError from '../../Errors/WaabotError';
import axiosInstance from '../Api'; 

const ApiRegister = async ({ email, firstname, lastname, password }) => {
  try {
    console.log('Sending registration request:', { email, firstname, lastname, password });
    const response = await axiosInstance.post('/users', {
      email,
      firstname,
      lastname,
      password,
      passwordConfirmation: password, 
    });

    console.log('Registration response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);

    let errorMessage = 'Registration failed';

    if (error.response) {
      if (error.response.status === 400) {
        errorMessage = error.response.data.message || 'Invalid registration data';
      } else if (error.response.status === 409) {
        errorMessage = 'User already exists';
      }
    }
    
    throw new WaabotError(errorMessage);
  }
};

export default ApiRegister;
