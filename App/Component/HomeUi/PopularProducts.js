import {
  View,
  ActivityIndicator,
  Pressable,
  ImageBackground,
  Image,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState, useContext } from "react";
import SmallText from "../../Common/SmallText";
import NoData from "../../Common/NoData";
import UnpublishedProductApi from "../../Api/Stores/UnpublishedStoreApi/StoreProductsApi/UnpublishedProductApi";

const PopularProducts = () => {
  const navigation = useNavigation();

  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(false);

  const ProductImage = require("../../Assets/Icons/Rectangle 107.png");
  const Img = require("../../Assets/Icons/Group 4.png");

//   useEffect(() => {
//     const fetchRecentProduct = async () => {
//       try {
//         const response = await UnpublishedProductApi();
//         setProduct(response);
//         setLoading(false);
//         console.log(response);
//       } catch (error) {
//         console.log(error, " error fetching");
//       }
//       setLoading(false);
//     };

//     fetchRecentProduct();
//   }, []);

  return (
    <View className="mt-4 ">
      {!loading ? (
        <FlatList
          data={!product.slice(0, 4)}
          renderItem={({ item }) => (
            <Pressable
              className="w-[187] h-[209px] rounded-[10px] mb-[60px] mr-[20]"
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
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
          ListEmptyComponent={
            !loading && (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <NoData
                  label={"No product to display"}
                  noStore={"Products hasn&apos;t been added to any shop front"}
                />
              </View>
            )
          }
        />
      ) : (
        <View className="justify-center items-center mt-10 mx-auto flex-1">
          <ActivityIndicator size="small" color="#3BB855" />
        </View>
      )}
    </View>
  );
};

export default PopularProducts;
