import axiosInstance from "../../../Api";

export const DeliveryApi = async ({
  id,
  isDeliveryNoteRequired,
  isDeliveryAddressRequired,
  location,
  fee,
}) => {

  const data = {
    isDeliveryNoteRequired,
    isDeliveryAddressRequired,
    deliveryFees: [
        {
            location,
            fee,
        },
    ],
};


try {
    const response = await axiosInstance.post(`/storefronts/${id}/delivery`, data);
    return response.data;
    console.log("Data being sent:", JSON.stringify(data, null, 2));
} catch (error) {
    console.log("Error in DeliveryApi:", error);
    throw error;
}
};


export const GetDeliveryApi = async (delId) => {
  try {
    const response = await axiosInstance.get(`/storefronts/${delId}/delivery`);
    return response.data;
  } catch (error) {
    console.log(error, "error getting delivery");
  }
};       

