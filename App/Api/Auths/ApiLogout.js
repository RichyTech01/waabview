import { clearTokens, removeItem  } from "../../Utils/Storage";


export const ApiLogout = async () => {
    try {
        await removeItem('accessToken');
        await removeItem('refreshToken');
    
        console.log('Logged out successfully.');
  
      await clearTokens();
  
    } catch (error) {
      console.log('Error logging out:', error.message);
      throw new WaabotError('Logout failed');
    }
  };

