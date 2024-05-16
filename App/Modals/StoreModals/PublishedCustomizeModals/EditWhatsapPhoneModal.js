import { View, Text, Keyboard, Pressable, Modal } from "react-native";

import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";

const EditWhatsapPhoneModal = ({isOpenEditWhatsapModal, setIsOpenEditWhatsapModal}) => {
    return ( 
        <Modal transparent animationType="slide" visible={isOpenEditWhatsapModal} onRequestClose={() => setIsOpenEditWhatsapModal(!isOpenEditWhatsapModal)}>
        <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
         <View className="bg-white h-[307px] rounded-t-[20px] ">
             <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
             <View className="mx-[20px] mt-[38]">
                 <Text>Edit store link</Text>
             </View>
             <View className="mt-[22]">
               <Input 
                  label={"Whatsapp"}
                  placeholder={"O9164633296"} 
                 />
             </View>
            
             <View>
                 <Button name={"Save"} onPress={() => setIsOpenEditWhatsapModal(false)} />
             </View>
         </View>
         </Pressable>
      </Modal> 
     );
}
 
export default EditWhatsapPhoneModal;