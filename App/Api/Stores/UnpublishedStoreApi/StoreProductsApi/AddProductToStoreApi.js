import axiosInstance from "../../../Api";

const AddProductToStoreApi = async (storeId, productIds) => {
    try {
        const response = await axiosInstance.post(`/storefronts/${storeId}/products`, {
            products: productIds
        });
        console.log(response.data);
        return response.data; 
    } catch (error) {
        console.log('Error adding products to store:', error.message);
        throw error;
    }
}

export default AddProductToStoreApi;
