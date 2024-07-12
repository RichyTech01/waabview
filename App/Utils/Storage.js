import AsyncStorage from "@react-native-async-storage/async-storage";


// Function to get an item from AsyncStorage
export const getItem = async (key) => {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    console.error(`Error getting item ${key}:`, error);
  }
};


// Function to set an item in AsyncStorage
export const setItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.error(`Error setting item ${key}:`, error);
  }
};

// Function to remove an item from AsyncStorage
export const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing item ${key}:`, error);
  }
};

// Function to store tokens
export const storeTokens = async (accessToken, refreshToken) => {
  try {
    await setItem('accessToken', accessToken);
    await setItem('refreshToken', refreshToken);
  } catch (error) {
    console.error('Error storing tokens:', error);
  }
};

// Function to clear tokens
export const clearTokens = async () => {
  try {
    await removeItem('accessToken');
    await removeItem('refreshToken');
  } catch (error) {
    console.error('Error clearing tokens:', error);
  }
};
