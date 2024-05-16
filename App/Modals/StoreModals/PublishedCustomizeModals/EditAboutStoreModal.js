import { View, Modal, Text, Pressable, TextInput, Keyboard } from "react-native";

import { useState } from "react";
import Button from "../../../Common/button";

const EditAboutStoreModal = ({isOpenEditAboutStoreModal, setIsOpenEditAboutStoreModal}) => {

    const [isFocused, setIsFocused] = useState(false)

    return ( 
        <Modal className="" animationType="slide" transparent visible={isOpenEditAboutStoreModal} onRequestClose={() => setIsOpenEditAboutStoreModal(!isOpenEditAboutStoreModal)}>
             <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
              <View className="bg-white h-[391px] rounded-t-[20px] ">
                  <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                  <View className="mx-[20px] mt-[18]">
                      <Text>Edit public store details</Text>
                  </View>
                  <View className="mx-[20px] mt-[22px] h-[172px] justify-between">
                    <Text className="text-[#1E1E1E] text-[12px] leading-[#1E1E1E] ">About Store</Text>
                    <TextInput
                        className={`h-[150px] pt-[10] pl-[10] rounded-[7px] leading-[16.94px] text-[14px] bg-[#F0EFF4] border-[#DDDCE6] border items-start    ${isFocused ? 'border-[#3BB855]':'border-[#DDDCE6]'}`}
                        placeholder="Write a short description about your store/business"
                        autoCorrect={false}
                        onBlur={() => setIsFocused(false)}
                        onFocus={() => setIsFocused(true)}
                        multiline
                        placeholderTextColor={"#0000004D"}
                        />
                  </View>
                 
                  <View>
                      <Button name={"Save"} onPress={() => setIsOpenEditAboutStoreModal(false)} />
                  </View>
              </View>
       </Pressable>
        </Modal>
     );
}
 
export default EditAboutStoreModal;

<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.09 14.09C12.7691 15.0969 11.1607 15.6547 9.5 15.6818C4.09091 15.6818 1 9.5 1 9.5C1.96119 7.70873 3.29433 6.14374 4.91 4.91M7.87727 3.50363C8.40917 3.37913 8.95373 3.31689 9.5 3.31818C14.9091 3.31818 18 9.5 18 9.5C17.5309 10.3775 16.9715 11.2037 16.3309 11.965M11.1382 11.1382C10.926 11.3659 10.67 11.5486 10.3857 11.6753C10.1013 11.802 9.79433 11.8702 9.48307 11.8756C9.17181 11.8811 8.86263 11.8239 8.57397 11.7073C8.28532 11.5907 8.0231 11.4172 7.80297 11.197C7.58284 10.9769 7.4093 10.7147 7.29271 10.426C7.17612 10.1374 7.11886 9.82819 7.12435 9.51693C7.12984 9.20566 7.19797 8.8987 7.32468 8.61433C7.45138 8.32997 7.63406 8.07404 7.86182 7.86181" stroke="#A4A3AF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1 1L18 18" stroke="#A4A3AF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
