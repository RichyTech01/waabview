import React, { useState } from "react";
import {
  View,
  Keyboard,
  Pressable,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import CustomText from "../../../Common/CustomText";
import Input from "../../../Common/TextInput";
import Button from "../../../Common/button";
import { EditStoreLinkApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreCustomized/EditStoreLinkApi";

const EditStoreLinkModal = ({
  isOpenEditStoreLinkModal,
  setIsOpenEditStoreLinkModal,
  id,
  setStoreLink,
}) => {
  const [newStoreLink, setNewStoreLink] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEditStoreLink = async () => {
    setIsSubmitting(true);
    try {
      await EditStoreLinkApi({ storeLink: newStoreLink, id });
      setStoreLink(newStoreLink);
      setIsOpenEditStoreLinkModal(false);
    } catch (error) {
      console.error("Error editing store link:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      transparent
      animationType="slide"
      visible={isOpenEditStoreLinkModal}
      onRequestClose={() =>
        setIsOpenEditStoreLinkModal(!isOpenEditStoreLinkModal)
      }
    >
      <Pressable
        className="bg-[#0000004D] flex-1 justify-end"
        onPress={() => Keyboard.dismiss()}
      >
        <Pressable
          className="flex-1"
          onPress={() => setIsOpenEditStoreLinkModal(!isOpenEditStoreLinkModal)}
        ></Pressable>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View className="bg-white h-[307px] rounded-t-[20px]">
            <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14px] mx-auto rounded-[3px]"></Pressable>
            <View className="mx-[20px] mt-[38px]">
              <CustomText className="text-[16px] leading-[16px]">
                Edit store link
              </CustomText>
            </View>
            <View className="mt-[22px]">
              <Input
                label={"Public link"}
                placeholder={"shopfront.waabot.com/levi-interiors"}
                value={newStoreLink}
                onChangeText={setNewStoreLink}
              />
            </View>
            <View>
              <Button
                name={"Save"}
                onPress={handleEditStoreLink}
                disabled={isSubmitting || !newStoreLink}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
};

export default EditStoreLinkModal;
