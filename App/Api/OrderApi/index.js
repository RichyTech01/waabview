import axiosInstance from "../Api";

export const GetOrderApi = async () => {
    try {
        const response = axiosInstance.get('/orders?page=2')
        return response;
    } catch (error) {
        console.log(error)
    }
}