import axiosInstance from "../Api";
import WaabotError from "../../Errors/WaabotError";


export default GetSession = async () => {
   try {
      const response = await axiosInstance.get('/sessions')
      console.log('Session Data:', response.data);

      return response.data;

   } catch (error) {
   
     console.log('error getting session ', error)
     throw new WaabotError('error',error)
   }
}