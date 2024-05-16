import { Modal, View, Text, Pressable} from "react-native";

import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";

const EditDeliveryFeeModalScreen = ({isOpenEditModal, setIsOpenEditModal}) => {
    return ( 
         <Modal visible={isOpenEditModal} onRequestClose={() => setIsOpenEditModal(!isOpenEditModal)} animationType="slide" transparent>
              <Pressable className="bg-[#0000004D] flex-1 justify-end" >
                    <View className="bg-white h-[391px] rounded-t-[20px] ">
                        <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                        <View className="mx-[20px] mt-[18]">
                            <Text>Edit delivery fee</Text>
                        </View>
                        <View className="mt-[22px] h-[164px] justify-between ">
                          <Input label={"Location"}/>
                            <Input label={"Price in (NGN)"}/>
                        </View>
                        <View>
                            <Button name={"Save"} onPress={() => setIsOpenEditModal(false)} />
                        </View>
                    </View>
             </Pressable>
        </Modal>
     );
}
 
export default EditDeliveryFeeModalScreen;




