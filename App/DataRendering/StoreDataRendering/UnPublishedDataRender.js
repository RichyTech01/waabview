import { useState, useEffect, useCallback } from "react";
import { View, Image, FlatList, Modal, Pressable, TouchableOpacity, RefreshControl, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import StoreApi from "../../Api/Stores/Index";
import NoData from "../../Common/NoData";

const downArrow = require('../../Assets/Icons/DownArrow.png');
const rigthArrow = require('../../Assets/Icons/Vector (9).png');
const AddIcon = require('../../Assets/Icons/AddIcon.png');

const UnPublishedDataRender = () => {
    const navigation = useNavigation();
    const [sortByModal, setSortByModal] = useState(false);
    const [data, setData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const response = await StoreApi(); 
            setData(response); 
            setRefreshing(false);
            setLoading(false) 
            console.log('Fetched Data:', response);
        } catch (error) {
            console.log('Fetch error:', error);
            setRefreshing(false); 
        }
    };
    

        const onRefresh = useCallback(() => {
            setRefreshing(true);
            fetchData(); 
        }, []);

        useEffect(() => {
            fetchData(); 
        }, []);

    return (
        <View >
            <View className="mt-[10] ">
                <View className="flex-row items-center justify-between py-3">
                    <CustomText className="text-[14px] leading-[16.94px]">
                       {data.length === 1 || data.length === 0 ? null : `${data.length} stores`}
                    </CustomText>
                    <Pressable onPress={() => setSortByModal(!sortByModal)} className="flex-row justify-evenly items-center bg-[#F1F1F1] rounded-[26px] w-[74px] h-[25px]">
                        <SmallText className="text-[12] leading-[14.52px]">sort by</SmallText>
                        <Image source={downArrow} />
                    </Pressable>
                </View>
                <FlatList
                    data={data}
                    renderItem={({ item }) => (
                        <Pressable
                            key={item._id}
                            className="bg-[#FFFFFF] rounded-[7px] border-[#EFEFEF] h-[64px] mt-[10] p-2 "
                            onPress={() => navigation.navigate('UnPublishedStoreD', { item })}
                        >
                            <View className="flex-row items-center justify-between">
                                <View className="h-[39px] justify-between w-[80%]">
                                    <SmallText>{item.name}</SmallText>
                                    <View className="flex-row gap-4">
                                        <SmallText className="text-[12px] text-[#00000099]">
                                            Products:<SmallText className="text-black">{item.products}</SmallText>
                                        </SmallText>
                                        <SmallText className="text-[12px] text-[#00000099] text-left">
                                            Orders:<SmallText className="text-black">{item.orders}</SmallText>
                                        </SmallText>
                                        <SmallText className="text-[12px] text-[#00000099] text-left">
                                            Revenue:<SmallText className="text-black"> {item.revenue}</SmallText>
                                        </SmallText>
                                    </View>
                                </View>
                                <View className="w-[13%] items-end">
                                    <Image source={rigthArrow} />
                                </View>
                            </View>
                        </Pressable>
                    )}
                    keyExtractor={(item) => item._id}
                    className="h-screen "
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                    ListEmptyComponent={!loading && <NoData label={'No unpublished store'} noStore={'There are no unpublished stores, click the + button below to create one'}/> }
                    ListFooterComponent={
                        loading ? (
                            <View style={{ marginVertical: 20 }}>
                                <ActivityIndicator size="small" color="#3BB855" />
                            </View>
                        ) : null
                    }
                    
                />
               
          
            </View>

            {sortByModal && (
                <View>
                    <Modal animationType="slide" transparent>
                        <View className="bg-[#0000004D] flex-1 justify-end">
                            <Pressable className="flex-1" onPress={() => setSortByModal(false)}/>
                            <View className="bg-white h-[391px] rounded-t-[20px]">
                                <Pressable onPress={() => setSortByModal(false)} className="bg-[#CACACA] w-[63px] h-[4px] mt-[12] mx-auto rounded-[3px] "></Pressable>
                                <View className="mx-[20px] mt-[12]">
                                    <SmallText>Sort by</SmallText>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
            )}

            <TouchableOpacity
                className="flex-1 h-[50px] w-[50px] bg-[#3BB855] rounded-full absolute mt-[-580 right-0 mb-[330px] justify-center items-center border border-[#3BB855] bottom-0"
                onPress={() => navigation.navigate('CreateStoreS')}
            >
                <Image source={AddIcon} />
            </TouchableOpacity>
        </View>
    );
};

export default UnPublishedDataRender;
