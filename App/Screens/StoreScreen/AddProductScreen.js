import {
  View,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  Pressable,
  Image,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from "react-native";
import Checkbox from "expo-checkbox";
import { useState, useEffect, useCallback, useContext } from "react";
import { CommonActions } from "@react-navigation/native";

import SmallText from "../../Common/SmallText";
import CustomText from "../../Common/CustomText";
import Button from "../../Common/button";
import NoData from "../../Common/NoData";
import Header from "../../Common/Header";
import ProductImg from "../../Assets/Svg/ProductImg.svg";
import StoreContext from "../../Context/IdContext";
import CreatedProductListApi from "../../Api/Stores/UnpublishedStoreApi/StoreProductsApi/CreatedProductListApi";
import AddProductToStoreApi from "../../Api/Stores/UnpublishedStoreApi/StoreProductsApi/AddProductToStoreApi";

const AddProductScreen = ({ navigation, route }) => {
  const { productId } = route.params;

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [checkedProducts, setCheckedProducts] = useState([]);

  const fetchProduct = async () => {
    try {
      const response = await CreatedProductListApi();
      setProducts(response);
    } catch (error) {
      console.log("Error fetching products: ", error.message);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchProduct();
  }, []);

  const addProductsToStore = async () => {
    {
      checkedProducts.length === 0 && Alert.alert("No products selected.");
    }
    console.log(productId);
    try {
        const response = await AddProductToStoreApi(productId, checkedProducts);
        if (response) {
            console.log("Products added successfully:", response);
            navigation.dispatch(CommonActions.goBack());
        }
    } catch (error) {
        console.log("Error adding products to store:", error.message);
    }
}

  const toggleCheckbox = (index) => {
    const updatedProducts = [...products];
    updatedProducts[index].checked = !updatedProducts[index].checked;
    setProducts(updatedProducts);

    const productId = updatedProducts[index]._id;
    if (updatedProducts[index].checked) {
      setCheckedProducts([...checkedProducts, productId]);
    } else {
      setCheckedProducts(checkedProducts.filter((id) => id !== productId));
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProduct();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-white ">
      <View>
        <Header label={"Add products to store"} />
      </View>

      {products ? (
        <FlatList
          data={products}
          renderItem={({ item, index }) => (
            <View className="border-b border-b-[#00000026] mx-[20px] mt-[25] pb-3">
              <View className="flex-row items-center justify-between ">
                <View className="w-[74px] h-[74px] rounded-[7px] bg-green-300 ">
                  <Image source={{ uri: item.images }} />
                </View>

                <Pressable
                  className="w-[76%] flex-row items-center justify-between "
                  onPress={() => toggleCheckbox(index)}
                >
                  <View className="h-[37px] justify-between  ">
                    <SmallText className="text-[14px] leading-[16.94px] ">
                      {item.name}
                    </SmallText>
                    <SmallText className="text-[#00000080] text-[14px] leading-[16.94px] ">
                      {item.quantity} in stock
                    </SmallText>
                  </View>
                  <View className="items-end flex-1 ">
                    <Checkbox
                      className="border-0 bg-[#D9D9D9] rounded-[3px] h-[17px] w-[17px]"
                      value={item.checked}
                      onValueChange={() => toggleCheckbox(index)}
                      color={item.checked ? "#3BB855" : undefined}
                    />
                  </View>
                </Pressable>
              </View>
            </View>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListFooterComponent={
            loading ? (
              <View style={{ marginVertical: 20 }}>
                <ActivityIndicator size="small" color="#3BB855" />
              </View>
            ) : null
          }
        />
      ) : (
        <View className="flex-1 ">
          <NoData
            label={"No Products "}
            noStore={
              "theres no product in the store yet, click add new product to create products"
            }
          />
        </View>
      )}

      <View className={` justify-end mb-[5%] `}>
        <View className={` ${Platform.OS === "android" ? "" : "]"}`}>
          <Button name={"Add products to store"} 
              disabled={checkedProducts.length === 0} 
              onPress={addProductsToStore} />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate("CreateNewProductS")}
          className="h-[50px] border rounded-[10px] mx-[20px] justify-center items-center border-[#3BB855] mt-[12px]"
        >
          <CustomText className="text-[#3BB855] text-[14px] font-[500] leading-[16.94px] ">
            Add new product
          </CustomText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AddProductScreen;
