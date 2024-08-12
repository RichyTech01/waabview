import axiosInstance from "../../../Api";

export const AddNewProductApi = async ({
  name,
  about,
  images,
  price,
  quantity,
  isPhysical,
}) => {
  const productData = JSON.stringify({
    name,
    about,
    images,
    price,
    quantity,
    isPhysical,
  });

  try {
    const response = await axiosInstance.post("/products", productData);
    return response.data;
  } catch (error) {
    console.error(
      "Error adding new product:",
      error.response?.data || error.message
    );
    throw error;
  }
};
