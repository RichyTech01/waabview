import axiosInstance from "../../../Api";


const StoreOrderApi = async ({orderId}) => {
    try {
        const response = await axiosInstance.get(`/storefronts/${orderId}/orders?page=1`)
        return response.data.result;
    } catch (error) {
        
    }
   
}
 
export default StoreOrderApi;               