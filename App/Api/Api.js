import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const baseURL = "https://v2.waabot.com/api/v2";

const axiosInstance = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    let accessToken = await AsyncStorage.getItem("accessToken");

    let refreshToken = await AsyncStorage.getItem("refreshToken");
    try {
      accessToken = JSON.parse(await AsyncStorage.getItem("accessToken"));
    } catch (error) {}

    try {
      refreshToken = JSON.parse(await AsyncStorage.getItem("refreshToken"));
    } catch (error) {}     

    if (accessToken && refreshToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
      config.headers["x-refresh"] = `${refreshToken}`;
    }
    // console.log(config.headers)

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  async (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(error?.response?.data || error?.message);
  }
);

export default axiosInstance;

