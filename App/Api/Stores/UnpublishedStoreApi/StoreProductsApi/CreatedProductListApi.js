import axiosInstance from "../../../Api";

const CreatedProductListApi = async () => {
    try {
        const response = await axiosInstance('/products')
        return response.data.data.results;
        
    } catch (error) {
        console.log('error:', error.message)
    }
}
 
export default CreatedProductListApi;