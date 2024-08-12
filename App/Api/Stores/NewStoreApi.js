import axiosInstance from "../Api";

export const NewStore = async ({ name, currency, storeLink }) => {
    const StoreData = JSON.stringify({
        name,
        currency,
        storeLink
    });

    try {
        const response = await axiosInstance.post('/storefronts', StoreData);
        return response;
    } catch (error) {
        console.error('Error creating store:', error.response?.data || error.message);
        throw error;
    }
};
