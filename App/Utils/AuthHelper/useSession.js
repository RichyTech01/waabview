import { useState, useEffect } from "react";
import GetSession from "../../Api/Auths/GetSession";
import { useNavigation } from "@react-navigation/native";


const UseSession = () => {

    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);


    const navigation = useNavigation(); 
  
    useEffect(() => {
      const initializeSession = async () => {
        try {
          const sessionData = await GetSession();
          setSession(sessionData);
        } catch (error) {
          console.error('No valid session found:', error);
          navigation.navigate('LogIn'); 
          
        } finally {
          setLoading(false);
        }      
      };
  
      initializeSession();
    }, []);

    return {session, loading}
}
 
export default UseSession;