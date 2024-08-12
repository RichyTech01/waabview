import {
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useEffect, useState } from "react";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";

import PublishedDataRender from "../../DataRendering/StoreDataRendering/PublishedDataRender";
import UnPublishedDataRender from "../../DataRendering/StoreDataRendering/UnPublishedDataRender";
import { platformColor } from "nativewind";
import storeApi from "../../Api/Stores/Index";

const StoreScreen = ({ navigation }) => {
  const [isPublishedActive, setIsPublishedActive] = useState(true);
  const [isUnpublishedActive, setIsUnpublishedActive] = useState(false);

  const [stores, setStores] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10 });

  const fetchStores = async () => {
    const storess = await storeApi.getAll(pagination);
    setStores(storess.data.results);
    console.log(stores);
  };

  const activatePublished = () => {
    setIsPublishedActive(true);
    setIsUnpublishedActive(false);
  };

  const activateUnpublished = () => {
    setIsPublishedActive(false);
    setIsUnpublishedActive(true);
  };

  // useEffect(() => {
  //   // alert("stores1");
  //   // console.log({ ok: "1" });
  //   fetchStores()
  //     .then((e) => {
  //       console.log( e );
  //     })
  //     .catch((e) => {
  //       console.error( e );
  //     });
  // }, []);

  return (
    <SafeAreaView className="h-screen bg-[#F7F7F7] ">
      <View className="flex-1 ">
        <View
          className={`h-[80px] justify-between mx-[20px] ${
            Platform.OS === "ios" ? "mt-[12]" : "mt-[20]"
          }`}
        >
          <CustomText className="font-[500] text-[18px] leading-[21px] ">
            stores 
          </CustomText>

          <View className="flex-row justify-between ">
            <TouchableOpacity
              onPress={activatePublished}
              className="w-[48.5%] justify-between items-center h-[26px]"
            >
              <SmallText
                className={`text-[12px] leading-[14.52px]  ${
                  isPublishedActive ? "text-[#000000]" : " text-[#00000080]"
                }`}
              >
                Published
              </SmallText>
              <View
                className={` w-[100%] rounded-[4px] h-[4px] ${
                  isPublishedActive ? "bg-[#3BB855]" : "bg-[#CFCFCF]"
                }`}
              ></View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={activateUnpublished}
              className="w-[48.5%] items-center h-[26px] justify-between "
            >
              <SmallText
                className={`text-[12px] leading-[14.52px]  ${
                  isUnpublishedActive ? "text-[#000000]" : " text-[#00000080]"
                }`}
              >
                UnPublished
              </SmallText>
              <View
                className={` w-[100%] rounded-[4px] h-[4px] ${
                  isUnpublishedActive ? "bg-[#3BB855]" : "bg-[#CFCFCF]"
                }`}
              ></View>
            </TouchableOpacity>
          </View>
        </View>

        {isPublishedActive && (
          <View className="mx-[20px] ">
            <PublishedDataRender />
          </View>
        )}

        {isUnpublishedActive && (
          <View className="mx-[20px]">
            <UnPublishedDataRender />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default StoreScreen;
