import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GetSession from "../Api/Auths/GetSession";
import * as SplashScreen from 'expo-splash-screen';
import axiosInstance from "../Api/Api";
import WaabotError from "../Errors/WaabotError";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        SplashScreen.preventAutoHideAsync(); 
        const session = await GetSession();
        if (session) {
          setUser(session.user);
        }
      } catch (error) {
        console.log("Error during session check:", error);
      } finally {
        setLoading(false);
        SplashScreen.hideAsync(); // Hide splash screen
      }
    };

    checkSession();
  }, []);

  const signIn = async (data) => {
    try {
      await setItem("accessToken", data.accessToken);
      await setItem("refreshToken", data.refreshToken);
      // const response = await axiosInstance.get('/sessions')
      // return response.data 
      setUser(data.user, response);
    } catch (error) {
      console.log("Error during sign in:", error);
      throw new WaabotError('error', error.message)
    }
  };

  const signOut = async () => {
    try {
      await AsyncStorage.removeItem("accessToken");
      await AsyncStorage.removeItem("refreshToken");
      setUser(null);
    } catch (error) {
      console.log("Error during sign out:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
