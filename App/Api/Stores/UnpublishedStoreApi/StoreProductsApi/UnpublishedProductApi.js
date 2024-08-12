import axiosInstance from "../../../Api";

const UnpublishedProductApi = async (storeId) => {
  console.log(storeId);
  try {
    const response = await axiosInstance.get(
      `/storefronts/${storeId}/products`
    );
    return response.data.data.results;
  } catch (error) {
    console.error("Error fetching products api:", error);
    throw error;
  }
};

export const addProductToStoreApi = async (productId, data) => {
  try {
    const response = await axiosInstance.post(
      `/storefronts/${storeId}/products`,
      { data }
    );
    console.log(response);
  } catch (error) {
    console.log(error);
  }
};

export default UnpublishedProductApi;
