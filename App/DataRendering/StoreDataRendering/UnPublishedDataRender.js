import { View, Text, Image, FlatList, Modal, Pressable, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";


import { UnpublishedData } from "../../Data/StoreData";

const downArrow = require('../../Assets/DownArrow.png')
const rigthArrow = require('../../Assets/Vector (9).png')
const AddIcon = require('../../Assets/AddIcon.png')


const UnPublishedDataRender = () => {

    const navigation = useNavigation();
    
    const [sortByModal, setSortByModal] = useState(false)

    const OpenSortModal = () => {
        setSortByModal(!sortByModal)
    } 

    return ( 
        <View>
           
        <View className="mt-[10]">
             <View className="flex-row items-center justify-between py-3">
                 <Text>1 store</Text>
                 <Pressable onPress={OpenSortModal} className="flex-row justify-evenly items-center  bg-[#F1F1F1] rounded-[26px] w-[74px] h-[25px] ">
                    <Text className="text-[12] leading-[14.52px] ">sort by</Text>
                    <Image source={downArrow}/>
                 </Pressable>
             </View>

           
                <FlatList
                data={UnpublishedData}
                renderItem={({item}) => {
                    return(
                        <Pressable className="bg-[#FFFFFF] rounded-[7px] border-[#EFEFEF] h-[64px] mt-[10] p-2 flex-it " onPress={() => navigation.navigate('UnPublishedStoreD', {item})} >
                            <View className="flex-row items-center justify-between ">
                            <View className="h-[39px] justify-between w-[80%]">
                                <Text>{item.name}</Text>
                                <View className="flex-row gap-4">
                                <Text className="text-[12px] text-[#00000099] ">Products:<Text className="text-black">{item.products}</Text> </Text>
                                    <Text className="text-[12px] text-[#00000099]  text-left">Orders:<Text className="text-black">{item.orders}</Text> </Text>
                                    <Text className="text-[12px] text-[#00000099] text-left">Revenue:<Text className="text-black"> {item.Revenue}</Text> </Text>
                                </View>
                            </View>
                            <View className="w-[13%] items-end">
                                <Image source={rigthArrow} />
                            </View>
                            </View>
                        </Pressable>
                       ) }}
                keyExtractor={item => item.id}
                className="h-screen"
                />
                    </View>

                    
            {sortByModal && (
                <View>
                    <Modal animationType="slide" transparent>
                        <View className="bg-[#0000004D] flex-1 justify-end">
                            <View className="bg-white h-[391px] rounded-t-[20px] ">
                                <Pressable onPress={() => setSortByModal(false)} className="bg-[#CACACA] w-[63px] h-[4px] mt-[12] mx-auto rounded-[3px] "></Pressable>
                                <View className="mx-[20px] mt-[12]">
                                    <Text>Sort by</Text>
                                </View>
                            </View>
                        </View>
                    </Modal>
                </View>
                )}
             <TouchableOpacity  className="flex- h-[50px] w-[50px] bg-[#3BB855] rounded-full absolute mt-[-580 right-0 mb-[310px] justify-center items-center border border-[#3BB855] bottom-0 " onPress={() => navigation.navigate('CreateStoreS')} >
                <Image source={AddIcon} />
            </TouchableOpacity>

            </View>
                );
            }
 
export default UnPublishedDataRender;