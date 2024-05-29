import { Modal, View, Pressable} from "react-native";

import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";
import SmallText from "../../../Common/SmallText";
import CustomText from "../../../Common/CustomText";

const AddDeliveryFeeModal = ({isOpenModal, setIsOpenModal}) => {
    return ( 
         <Modal visible={isOpenModal} onRequestClose={() => setIsOpenModal(!isOpenModal)} animationType="slide" transparent>
              <Pressable className="bg-[#0000004D] flex-1 justify-end" >
              <Pressable className="flex-1 " onPress={()=> setIsOpenModal(!isOpenModal)}></Pressable>
                    <View className="bg-white h-[391px] rounded-t-[20px] ">
                        <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                        <View className="mx-[20px] mt-[18]">
                            <SmallText>Add custom delivery fee</SmallText>
                        </View>
                        <View className="mt-[22px] h-[164px] justify-between ">
                          <Input label={"Location"} placeholder={"lagos Island"}/>
                            <Input label={"Price in (NGN)"} placeholder={"2,500"}/>
                        </View>
                        <View>
                            <Button name={"Save"} onPress={() => setIsOpenModal(false)} />
                        </View>
                    </View>
             </Pressable>
        </Modal>
     );
}
 
export default AddDeliveryFeeModal;