import { View,  SafeAreaView, Image, TouchableOpacity, Pressable  } from "react-native";
import { useState } from "react";

import CustomText from "../../../../Common/CustomText";
import SmallText from "../../../../Common/SmallText";

import AddDeliveryFeeModal from "../../../../Modals/StoreModals/PublishedDeliveryModals/AddDeliveryFeeModal";
import EditDeliveryFeeModalScreen from "../../../../Modals/StoreModals/PublishedDeliveryModals/EditDeliveryFeeModalScreen";

const mapImg = require('../../../../Assets/Icons/Group 2023.png')
const PendinggImg = require('../../../../Assets/Icons/Polygon 2.png')
const DeleteIcon = require('../../../../Assets/Icons/DeleteIcon.png')
const EditIcon = require('../../../../Assets/Icons/EditIcon.png')

const PublishedDeliveryList = () => {

    const [isOpenModal, setIsOpenModal] = useState(false)
    const [isOpenEditModal, setIsOpenEditModal] = useState(false)

    const openModal = () => {
        setIsOpenModal(!isOpenModal)
    }

    const handleOpenIsEditOpen = () => {
        setIsOpenEditModal(!isOpenEditModal)
    } 
    
    const delivery = false 

    return ( 
        <SafeAreaView className=" mx-[20px] ">
           <View className=" mt-[20px] h-[206px] border border-[#EFEFEF] rounded-[10px] shadow-md bg-white">
            <View className="mx-[19px] my-[17px]  ">
               <CustomText className="text-[16px] font-[500] leading-[19.36px] ">Delivery Fields</CustomText>
               <View className=" ">
                <View className="mt-[20] border-b-[0.5px] py-[20] border-[#0000004D]">
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center ">
                            <Image source={mapImg}/>
                            <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] antialiased ml-[5px]">Delivery address</SmallText>
                        </View>
                        <View className="bg-[#F2F2F2] w-[98px] h-[31px] justify-evenly items-center rounded-[3px] flex-row">
                            <SmallText>Required </SmallText>
                            <Image source={PendinggImg}/>
                        </View>
                    </View>
                </View>

                 <View className="flex-row items-center justify-between my-[20] ">
                    <View className="flex-row items-center ">
                        <Image source={mapImg}/>
                        <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] antialiased ml-[5px]">Delivery note</SmallText>
                    </View>
                    <View className="bg-[#F2F2F2] w-[98px] h-[31px] justify-evenly items-center rounded-[3px] flex-row">
                        <SmallText>Optional </SmallText>
                        <Image source={PendinggImg}/>
                    </View>
                 </View>
            </View>
            </View>
          </View>

          <View className="bg-white shadow-md rounded-[10px] border border-[#EFEFEF] mt-[30px] min-h-[182px] ">
             <View className="mx-[19px] my-[19px] ">
               <CustomText className="text-[16px] font-[500] leading-[19.36px] ">Delivery Fees</CustomText>

               <View className="min-h-[91px] justify-between mt-[20px] ">
                  <SmallText className="leading-[21px] text-[#00000099] text-[14px]  ">Set up custom delivery fees for each location you deliver to.</SmallText>
                  {delivery ? (
                  <TouchableOpacity onPress={openModal} className="bg-[#F2F2F2] h-[31px] justify-center items-center rounded-[3px]  w-[148px]" >
                    <SmallText className="text-[#000000C7] text-[14px] leading-[16.94px] ">+ Add delivery fee</SmallText>
                  </TouchableOpacity>
                  ) :(
                  <View>
                    <View className="flex-row justify-between items-center  border-b-[0.5px] border-[#0000004D] py-[15]">
                        <SmallText className='text-[14px] leading-[16.94px] w-1/3'>Lagos Island</SmallText>
                        <SmallText className="text-[12px] leading-[14.52px] w-1/3 text-center">₦2,500.00</SmallText>
                        <View className="flex-row items-center space-x-2 w-1/3 justify-end">
                            <View className="bg-[#F5F5F5] h-[35px] w-[35px] rounded-full  justify-center items-center ">
                                <Image source={EditIcon}/>
                            </View>
                            <View className="bg-[#F5F5F5] h-[35px] w-[35px] rounded-full justify-center items-center">
                                <Image source={DeleteIcon}/>
                            </View>
                        </View>
                    </View>
                    <View className="flex-row justify-between items-center  border-b-[0.5px] border-[#0000004D] py-[15]">
                        <SmallText className='text-[14px] leading-[16.94px] w-1/3'>Abuja</SmallText>
                        <SmallText className="text-[12px] leading-[14.52px] w-1/3 text-center">₦2,500.00</SmallText>
                        <View className="flex-row items-center space-x-2 w-1/3 justify-end">
                            <TouchableOpacity onPress={handleOpenIsEditOpen} className="bg-[#F5F5F5] h-[35px] w-[35px] rounded-full  justify-center items-center ">
                                <Image source={EditIcon}/>
                            </TouchableOpacity>
                            <View className="bg-[#F5F5F5] h-[35px] w-[35px] rounded-full justify-center items-center">
                                <Image source={DeleteIcon}/>
                            </View>
                        </View>
                    </View>
                  </View>
                  )} 
               </View>
             </View>
          </View>

            {isOpenModal && (
                <View>
                    <AddDeliveryFeeModal
                    isOpenModal={isOpenModal}
                     setIsOpenModal={setIsOpenModal}

                     />
                </View>
            )}

            {isOpenEditModal && (
                <View>
                    <EditDeliveryFeeModalScreen
                    isOpenEditModal={isOpenEditModal}
                    setIsOpenEditModal={setIsOpenEditModal}

                     />
                </View>
            )}
          
       </SafeAreaView>
     );
}
 
export default PublishedDeliveryList;