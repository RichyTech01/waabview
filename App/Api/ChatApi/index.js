import axiosInstance from "../Api";

const ChatListApi = async () => {
    try {
        const response = await axiosInstance.get()
        console.log(response.data)
    } catch (error) {
        console.log('error:', error)
    }
}
 
export default ChatListApi;