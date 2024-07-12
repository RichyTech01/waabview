import { View, Keyboard, Pressable, Modal, KeyboardAvoidingView, Platform } from "react-native";


import CustomText from "../../../Common/CustomText";
import Input from "../../../Common/TextInput";
import SmallText from "../../../Common/SmallText";
import Button from "../../../Common/button";

const EditStoreLinkModal = ({isOpenEditStoreLinkModal, setIsOpenEditStoreLinkModal}) => {

    
    return ( 
        <Modal transparent animationType="slide" visible={isOpenEditStoreLinkModal} onRequestClose={() => setIsOpenEditStoreLinkModal(!isOpenEditStoreLinkModal)}>

             <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
             <Pressable className="flex-1 " onPress={()=> setIsOpenEditStoreLinkModal(!isOpenEditStoreLinkModal)}></Pressable>
             <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding': 'height'}>
              <View className="bg-white h-[307px] rounded-t-[20px] ">
                  <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                  <View className="mx-[20px] mt-[38]">
                      <CustomText className="text-[16px] leading-[16px]">Edit store link</CustomText>
                  </View>
                  <View className="mt-[22]">
                    <Input 
                      label={"Public link"}
                      placeholder={"shopfront.waabot.com/levi-interiors"} 
                      />
                  </View>
                 
                  <View>
                      <Button name={"Save"} onPress={() => setIsOpenEditStoreLinkModal(false)} />
                  </View>
              </View>
              </KeyboardAvoidingView>
              </Pressable>
        </Modal>
     );
}
 
export default EditStoreLinkModal;