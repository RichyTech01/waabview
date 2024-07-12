import { View, Keyboard, Pressable, Modal, TextInput, KeyboardAvoidingView, Platform } from "react-native";

import CustomText from "../../../Common/CustomText";
import Button from "../../../Common/button";
import SmallText from "../../../Common/SmallText";
import DropDownImg from '../../../Assets/Svg/InputDropdownImg.svg'

const EditWhatsapPhoneModal = ({isOpenEditWhatsapModal, setIsOpenEditWhatsapModal}) => {
    return ( 
        <Modal transparent animationType="slide" visible={isOpenEditWhatsapModal} onRequestClose={() => setIsOpenEditWhatsapModal(!isOpenEditWhatsapModal)}>
        <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
        <Pressable className="flex-1 " onPress={()=> setIsOpenEditWhatsapModal(!isOpenEditWhatsapModal)}></Pressable>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding': 'height'}>

         <View className="bg-white h-[307px] rounded-t-[20px] ">
             <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
             <View className="mx-[20px] mt-[38]">
                 <CustomText className="text-[16px] leading-[16px]">Edit store link</CustomText>
             </View>

             <View className="mx-[20] mt-[22] h-[72] justify-between">
                <CustomText className="text-[12px] leading-[14.52px] text-[#1E1E1E] ">Whatsapp</CustomText>
             <View className=" bg-[#F0EFF4] border border-[#DDDCE6] h-[50] rounded-[7px] flex-row items-center ">
                <View className="flex-row items-center w-[20%] justify-evenly h-[31]">
                  <SmallText className="text-[#000000CC] text-[12px] leading-[14.52px] ">+234</SmallText>
                   <DropDownImg />
                </View>
                <TextInput
                  className="flex-1 border-l border-l-[#00000026] h-[31] pl-3"
                  placeholder="9164633296"
                  placeholderTextColor={"#000000CC"}
                />
             </View>
             </View>
            
             <View>
                 <Button name={"Save"} onPress={() => setIsOpenEditWhatsapModal(false)} />
             </View>
         </View>
         </KeyboardAvoidingView>
         </Pressable>
      </Modal> 
     );
}
 
export default EditWhatsapPhoneModal;