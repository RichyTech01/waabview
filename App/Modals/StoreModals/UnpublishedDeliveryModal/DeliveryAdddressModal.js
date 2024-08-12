import { Modal, View, Pressable, SafeAreaView, Keyboard } from "react-native";
import CustomText from "../../../Common/CustomText";
import { DeliveryApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreDeliveryApi";

const DeliveryAdddressModal = ({setIsAddressOpen, isAddressOpen, id, setDeliveryAddress, }) => {

    const handleSelection = async (option) => {
        const DeliveryAddress = option === 'Required';

        setDeliveryAddress(option);
        setIsAddressOpen(false);

        try {
            const response = await DeliveryApi({ isDeliveryAddressRequired: DeliveryAddress, id });
            console.log(response);
        } catch (error) {
            console.log(error.message);
        }
    };


    return ( 
        <Modal className="" animationType="slide" transparent visible={isAddressOpen} onRequestClose={() => setIsAddressOpen(!isAddressOpen)}>
            <SafeAreaView className="flex-1">
             <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
             <Pressable className="flex-1 " onPress={() => setIsAddressOpen(!isAddressOpen)}></Pressable>
             <View>
              <View className="bg-white h-[141px] rounded-t-[20px]  ">
                  <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                <View className="">
                    <Pressable onPress={() => handleSelection('Required')} className="h-1/2 justify-center items-center border-b border-b-[#CACACA]  ">
                        <CustomText>Required</CustomText>
                    </Pressable>
                    <Pressable onPress={() => handleSelection('Optional')} className="h-1/2 justify-center items-center ">
                        <CustomText >Optional</CustomText>
                    </Pressable>
                </View>
              </View>
             </View>        
       </Pressable>
       </SafeAreaView>
        </Modal>
     );
}
 

export default DeliveryAdddressModal;