import {
  View,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
  Keyboard,
  Platform,
} from "react-native";

import { useState } from "react";

import CustomText from "../../../Common/CustomText";
import Input from "../../../Common/TextInput";
import Header from "../../../Common/Header";
import Button from "../../../Common/button";
import PickProductImg from "../../../Helper/PickProductImg";
import ToggleSwitch from "../../../Common/Switch";

import { AddNewProductApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreProductsApi/AddNewProductApi";

const CreateNewProductScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [about, setAbout] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isPhysical, setIsPhysical] = useState(false);
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const data = !name || !price || !about || !quantity || images.length === 0;

  const addNewProduct = async () => {
    setIsSubmitting(true);
    try {
      const product = {
        name,
        about,
        images,
        price,
        quantity,
        isPhysical,
      };

      const response = await AddNewProductApi(product);
      if (response) {
        navigation.navigate("AddProductS");
      }
      console.log("Product added successfully:", response);
    } catch (error) {
      console.error("Failed to add product:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      onPointerCancel={Keyboard.dismiss}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1 bg-white ">
        <Header label={"New product"} />

        <ScrollView className="pt-3">
          <View>
            <PickProductImg images={images} setImages={setImages} />

            <View className=" mt-[20px]">
              <View>
                <Input label={"Name"} value={name} onChangeText={setName} />
              </View>

              <View className="mt-[20px]">
                <Input
                  label={"Price in (NGN)"}
                  value={price}
                  onChangeText={setPrice}
                />
              </View>

              <View className="mt-[20px]  ">
                <Input
                  label={"In Stock"}
                  value={quantity}
                  onChangeText={setQuantity}
                />
              </View>

              <View className="mx-[20px] mt-[20px] h-[231px] justify-between flex-col ">
                <CustomText className="text-[12px] font-[500] leading-[14.52px] text-[#1E1E1E] opacity-80   ">
                  Description
                </CustomText>
                <TextInput
                  multiline
                  numberOfLines={4}
                  className="border border-[#DDDCE6] h-[209px] rounded-[7px] text-[#000000CC] text-[14px] leading-[21px] px-3 bg-[#F0EFF4] "
                  textAlignVertical="top"
                  value={about}
                  onChangeText={setAbout}
                />
              </View>

              <View className="flex-row items-center mt-[12px] mx-[20] ">
                <CustomText className="text-[#000000B2] text-[12px] leading-[14.52px] font-[500]  ">
                  This product contains one or more physical goods
                </CustomText>
                <View className="">
                  <ToggleSwitch
                    isPhysical={isPhysical}
                    setIsPhysical={setIsPhysical}
                  />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        <View className="justify-end flex-1">
          <Button
            disabled={data || isSubmitting}
            name="Add new product"
            onPress={addNewProduct}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default CreateNewProductScreen;
