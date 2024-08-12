import {
  View,
  SafeAreaView,
  ScrollView,
  Pressable,
  ImageBackground,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState, useCallback, useContext } from "react";

import SmallText from "../../../Common/SmallText";
import NoData from "../../../Common/NoData";
import UnpublishedProductApi from "../../../Api/Stores/UnpublishedStoreApi/StoreProductsApi/UnpublishedProductApi";
import StoreContext from "../../../Context/IdContext";

const ProductImage = require("../../../Assets/Icons/Rectangle 107.png");
const Img = require("../../../Assets/Icons/Group 4.png");
const AddIcon = require("../../../Assets/Icons/AddIcon.png");

const UnPublishedProductList = ({ productId }) => {
  const { storeId } = useContext(StoreContext);

  const navigation = useNavigation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProduct = async () => {
    try {
      console.log(storeId);
      const response = await UnpublishedProductApi(productId);
      setProducts(response);
      setRefreshing(false);
      console.log(response);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching products: ", error);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProduct();
  }, []);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  return (
    <View className="h-screen ">
      <View className=" pt-3 pb-36 flex-1">

        <FlatList
          data={products}
          renderItem={({ item }) => (
            <Pressable
              className="w-[47%] h-[209px] rounded-[10px] mb-[60px]"
              onPress={() => navigation.navigate("StoreProductD", { item })}
            >
              <ImageBackground
                className="h-full items-end overflow-hidden rounded-[10px]"
                source={ProductImage}
              >
                <View className="bg-[#00000080] rounded-[20px] w-[38px] h-[22px] mr-[10px] mt-[10px] items-center justify-evenly flex-row">
                  <SmallText className="text-white text-[10px] leading-[12.1px]">
                    {item.images.length}
                  </SmallText>
                  <Image source={Img} />
                </View>

                <View className="bg-[#00000080] rounded-[20px] px-[7px] py-[5px] justify-center items-center mt-[140px] mr-[10px]">
                  <SmallText className="text-[10px] leading-[12.1px] text-white">
                    {item.isPhysical === true
                      ? "physical product"
                      : "not physical product"}
                  </SmallText>
                </View>
              </ImageBackground>

              <View className="mt-[10px]">
                <SmallText className="leading-[16.94px] text-[14px]">
                  {item.name}
                </SmallText>
                <SmallText className="text-[#00000099] text-[12px] leading-[14.52px]">
                  {item.quantity} in stock
                </SmallText>
              </View>
            </Pressable>
          )}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          ListEmptyComponent={
            !loading && (
              <NoData
                label={"No products yet"}
                noStore={
                  "There are no unpublished products, click the + button below to create one"
                }
              />
            )
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 5,
          }}
          ListFooterComponent={
            loading ? (
              <View style={{ marginVertical: 20 }}>
                <ActivityIndicator size="small" color="#3BB855" />
              </View>
            ) : null
          }
        />
      </View>

      <TouchableOpacity
        className=" h-[50px] w-[50px] bg-[#3BB855] rounded-full absolute top-[65%] bottom-0 right-0 mb-[200 justify-center items-center mr-[20] border border-[#3BB855] "
        onPress={() => navigation.navigate("AddProductS", { productId })}
      >
        <Image source={AddIcon} />
      </TouchableOpacity>
    </View>
  );
};

export default UnPublishedProductList;
