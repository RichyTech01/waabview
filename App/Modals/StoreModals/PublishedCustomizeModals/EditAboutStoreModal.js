import {
  View,
  Modal,
  Pressable,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import CustomText from "../../../Common/CustomText";
import { useState } from "react";
import Button from "../../../Common/button";
import { EditStoreLinkApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreCustomized/EditStoreLinkApi";

const EditAboutStoreModal = ({
  isOpenEditAboutStoreModal,
  setIsOpenEditAboutStoreModal,
  id,
  setAboutStore,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [newAboutStore, setNewAboutStore] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const HandleEditStore = async () => {
    setSubmitting(true);
    try {
      await EditStoreLinkApi({ about: newAboutStore, id });
      setAboutStore(newAboutStore);
      setIsOpenEditAboutStoreModal(false);
    } catch (error) {
      console.log("error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      className=""
      animationType="slide"
      transparent
      visible={isOpenEditAboutStoreModal}
      onRequestClose={() =>
        setIsOpenEditAboutStoreModal(!isOpenEditAboutStoreModal)
      }
    >
      <Pressable
        className="bg-[#0000004D] flex-1 justify-end"
        onPress={() => Keyboard.dismiss()}
      >
        <Pressable
          className="flex-1 "
          onPress={() =>
            setIsOpenEditAboutStoreModal(!isOpenEditAboutStoreModal)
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
                About Store
              </CustomText>
              <TextInput
                className={`h-[150px] pt-[10] pl-[10] rounded-[7px] leading-[16.94px] text-[14px] bg-[#F0EFF4] border-[#DDDCE6] border items-start    ${
                  isFocused ? "border-[#3BB855]" : "border-[#DDDCE6]"
                }`}
                placeholder="Write a short description about your store/business"
                autoCorrect={false}
                onBlur={() => setIsFocused(false)}
                onFocus={() => setIsFocused(true)}
                multiline
                placeholderTextColor={"#0000004D"}
                value={newAboutStore}
                onChangeText={setNewAboutStore}
              />
            </View>

            <View>
              <Button
                name={"Save"}
                disabled={submitting || !newAboutStore}
                onPress={HandleEditStore}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
};

export default EditAboutStoreModal;
