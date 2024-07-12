import { View, Keyboard, Pressable, Modal, KeyboardAvoidingView, Platform } from "react-native";

import CustomText from "../../../Common/CustomText";
import SmallText from "../../../Common/SmallText";
import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";

const EmailAddressModal = ({isOpenEditEmailModal, setIsOpenEditEmailModal }) => {

    return ( 
        <Modal transparent animationType="slide" visible={isOpenEditEmailModal} onRequestClose={() => setIsOpenEditEmailModal(!isOpenEditEmailModal)}>
        <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
        <Pressable className="flex-1 " onPress={()=> setIsOpenEditEmailModal(!isOpenEditEmailModal)}></Pressable>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios'? 'padding':'height'}>
         <View className="bg-white h-[307px] rounded-t-[20px] ">
             <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
             <View className="mx-[20px] mt-[38]">
                 <CustomText className="text-[16px] leading-[16px]">Edit store link</CustomText>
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
         </KeyboardAvoidingView>
         </Pressable>
   </Modal>
     );
}
 
export default EmailAddressModal;