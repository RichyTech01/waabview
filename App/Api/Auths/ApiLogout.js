import { clearTokens } from "../../Utils/Storage";


const ApiLogout = async () => {
    try {
      const response = await clearTokens()
      return response;
      } catch (error) {
        console.error("Error deleting session from API", error);
        throw new WaabotError('error', error)
      }
    }

export default ApiLogout;
