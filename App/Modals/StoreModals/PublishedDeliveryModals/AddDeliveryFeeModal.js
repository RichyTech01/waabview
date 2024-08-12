import { Modal, View, Pressable, KeyboardAvoidingView, ActivityIndicator} from "react-native";
import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";
import SmallText from "../../../Common/SmallText";
import { useState } from "react";
import { DeliveryApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreDeliveryApi";

const AddDeliveryFeeModal = ({isOpenModal, setIsOpenModal, id, refreshDeliveryFees, name}) => {
    const [location, setLocation] = useState("");
    const [fee, setFee] = useState("");
    const [loading, setLoading] = useState(false);

    const addDeliveryFees = async () => {
        setLoading(true)          
        try {
            const response = await DeliveryApi({ location, fee, id });
            console.log("Response from API:", response.data.deliveryFees);
            setIsOpenModal(false);

        } catch (error) {
            console.log("Error in addDeliveryFees:", error);
        }
        refreshDeliveryFees()
        setLoading(false)          

    };


    return ( 
         <Modal visible={isOpenModal} onRequestClose={() => setIsOpenModal(!isOpenModal)} animationType="slide" transparent>
              <Pressable className="bg-[#0000004D] flex-1 justify-end" >
              <Pressable className="flex-1 " onPress={()=> setIsOpenModal(!isOpenModal)}></Pressable>
              <KeyboardAvoidingView behavior='padding'>
                    <View className="bg-white h-[371px] rounded-t-[20px] ">
                        <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                        <View className="mx-[20px] mt-[18]">
                            <SmallText>{name}</SmallText>
                        </View>
                        <View className="mt-[22px] h-[164px] justify-between ">
                          <Input label={"location"} value={location} onChangeText={setLocation} placeholder={"lagos Island"}/>
                            <Input keyboardType="numeric" inputMode="numeric" label={"Price in (NGN)"} value={fee}onChangeText={setFee} placeholder={"2,500"}/>
                        </View>
                        <View>
                            <Button name={loading ? <ActivityIndicator size={'small'} color={"white"}/> : 'Save'} disabled={!location || !fee} onPress={addDeliveryFees} />
                        </View>
                    </View>
                    </KeyboardAvoidingView>
             </Pressable>
        </Modal>
     );
}
 
export default AddDeliveryFeeModal;