import axiosInstance from "../../../Api";

export const EditStoreLinkApi = async ({
  storeLink,
  id,
  welcomeMessage,
  about,
}) => {
  try {
    const response = await axiosInstance.post(`/storefronts/${id}`, {
      storeLink,
      welcomeMessage,
      about,
    });
    return response.data;
  } catch (error) {
    console.error("Error editing store link:", error);
    throw error;
  }
};

export const GetStoreLinkApi = async (storefrontId) => {
  try {
    const response = await axiosInstance.get(`/storefronts/${storefrontId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching storefront data:", error);
    throw error;
  }
};
