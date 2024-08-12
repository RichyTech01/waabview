import { createContext, useState, useEffect } from 'react';
import { storeTokens, getItem, removeItem } from '../Utils/Storage';
import {  ApiLogout } from '../Api/Auths/ApiLogIn';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuthStatus = async () => {
      const accessToken = await getItem('accessToken');
      setIsAuthenticated(!!accessToken);
    };
    checkAuthStatus();
  }, []);

  const handleLogout = async (navigation) => {
    try {
      await ApiLogout();
      setIsAuthenticated(false);
      navigation.reset({
        index: 0,
        routes: [{ name: 'AuthNavigator' }],
      });
    } catch (error) {
      console.error('Error logging out:', error.message);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
};
