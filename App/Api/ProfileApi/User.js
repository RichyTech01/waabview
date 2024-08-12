import axiosInstance from "../Api";
import WaabotError from "../../Errors/WaabotError";

const getUser = async () => {
    try {
      const response = await axiosInstance.get('/users');
      return response.data.data; 
     
    } catch (error) {

      console.error('Error fetching user profile:', error);
      throw new WaabotError('Failed to fetch user profile.');
    }
  };
  
  export default getUser;
