import axiosInstance from "../Api";
import WaabotError from "../../Errors/WaabotError";

export const AllOrders = async () => {

    try {
        const response = await axiosInstance.get('/storefronts/:id/orders?page=1')
        return response.data
    } catch (error) {
        throw new WaabotError('error', error)

        
    }

}