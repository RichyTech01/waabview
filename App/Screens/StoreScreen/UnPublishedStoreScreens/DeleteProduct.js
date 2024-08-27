import axiosInstance from "../../../Api/Api";

const DeleteProduct = async (productId, storeId) => {
    
    try {
        const response = await axiosInstance.delete(`/storefronts/${storeId}/products/remove`, {
            products: productId
        });
        console.log('productId', productId)
        console.log('success',response.data.message);
        return response.data; 
    } catch (error) {
        console.log('Deleting error:', error);
        return null;
    }
}
 
export default DeleteProduct;