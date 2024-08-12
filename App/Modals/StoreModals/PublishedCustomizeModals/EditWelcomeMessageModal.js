import {
  View,
  Modal,
  Pressable,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useState } from "react";

import { EditStoreLinkApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreCustomized/EditStoreLinkApi";
import CustomText from "../../../Common/CustomText";
import Button from "../../../Common/button";

const EditWelcomeMessageModal = ({
  setIsOpenEditWelcomeMessageModal,
  isOpenEditWelcomeMessageModal,
  id,
  setWelcomeMessage,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [newWelcomeMessage, setNewWelcomeMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEditStoreLink = async () => {
    setIsSubmitting(true);
    try {
      await EditStoreLinkApi({ welcomeMessage: newWelcomeMessage, id });
      setWelcomeMessage(newWelcomeMessage);
      setIsOpenEditWelcomeMessageModal(false);
    } catch (error) {
      console.error("Error editing store welcome message:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      visible={isOpenEditWelcomeMessageModal}
      onRequestClose={() =>
        setIsOpenEditWelcomeMessageModal(!isOpenEditWelcomeMessageModal)
      }
      animationType="slide"
      transparent
    >
      <Pressable
        className="bg-[#0000004D] flex-1 justify-end"
        onPress={() => Keyboard.dismiss()}
      >
        <Pressable
          className="flex-1 "
          onPress={() =>
            setIsOpenEditWelcomeMessageModal(!isOpenEditWelcomeMessageModal)
          }
        ></Pressable>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View className="bg-white h-[391px] rounded-t-[20px] ">
            <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
            <View className="mx-[20px] mt-[18]">
              <CustomText className="text-[16px] leading-[16px]">
                Edit public store details
              </CustomText>
            </View>
            <View className="mx-[20px] mt-[22px] h-[172px] justify-between">
              <CustomText className="text-[#1E1E1E] text-[12px] leading-[#1E1E1E] ">
                Welcome message
              </CustomText>
              <TextInput
                className={`h-[150px] pt-[10] pl-[15] rounded-[7px] leading-[16.94px]  text-[14px] bg-[#F0EFF4] border-[#DDDCE6] border items-start    ${
                  isFocused ? "border-[#3BB855]" : "border-[#DDDCE6]"
                }`}
                placeholder="Your stores welcome message goes here"
                autoCorrect={false}
                onBlur={() => setIsFocused(false)}
                onFocus={() => setIsFocused(true)}
                multiline
                placeholderTextColor={"#0000004D"}
                value={newWelcomeMessage}
                onChangeText={setNewWelcomeMessage}
              />
            </View>

            <View>
              <Button
                name={"Save"}
                disabled={isSubmitting || !newWelcomeMessage}
                onPress={handleEditStoreLink}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
};

export default EditWelcomeMessageModal;
