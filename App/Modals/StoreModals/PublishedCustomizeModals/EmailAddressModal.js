import { View, Text, Keyboard, Pressable, Modal } from "react-native";

import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";

const EmailAddressModal = ({isOpenEditEmailModal, setIsOpenEditEmailModal }) => {

    return ( 
        <Modal transparent animationType="slide" visible={isOpenEditEmailModal} onRequestClose={() => setIsOpenEditEmailModal(!isOpenEditEmailModal)}>
        <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
         <View className="bg-white h-[307px] rounded-t-[20px] ">
             <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
             <View className="mx-[20px] mt-[38]">
                 <Text>Edit store link</Text>
             </View>
             <View className="mt-[22]">
               <Input 
                  label={"Email address"}
                  placeholder={"johndoe@gmail.com"} 
                 />
             </View>
            
             <View>
                 <Button name={"Save"} onPress={() => setIsOpenEditEmailModal(false)} />
             </View>
         </View>
         </Pressable>
   </Modal>
     );
}
 
export default EmailAddressModal;