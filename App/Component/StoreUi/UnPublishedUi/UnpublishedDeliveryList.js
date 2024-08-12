import { View, Image, TouchableOpacity, Pressable, ActivityIndicator, FlatList } from "react-native";
import { useState, useEffect } from "react";

import CustomText from "../../../Common/CustomText";
import SmallText from "../../../Common/SmallText";
import AddDeliveryFeeModal from "../../../Modals/StoreModals/PublishedDeliveryModals/AddDeliveryFeeModal";
import EditDeliveryFeeModalScreen from "../../../Modals/StoreModals/PublishedDeliveryModals/EditDeliveryFeeModalScreen";
import DeliveryAdddressModal from "../../../Modals/StoreModals/UnpublishedDeliveryModal/DeliveryAdddressModal";
import DeliveryNoteModal from "../../../Modals/StoreModals/UnpublishedDeliveryModal/DeliveryNoteModal";
import { GetDeliveryApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreDeliveryApi";


const mapImg = require('../../../Assets/Icons/Group 2023.png')
const PendinggImg = require('../../../Assets/Icons/Polygon 2.png')
const DeleteIcon = require('../../../Assets/Icons/DeleteIcon.png')
const EditIcon = require('../../../Assets/Icons/EditIcon.png')


const UnpublishedDeliveryList = ({delId}) => {

       const [isOpenModal, setIsOpenModal] = useState(false)
       const [isOpenEditModal, setIsOpenEditModal] = useState(false)
       const [DeliveryAddress, setDeliveryAddress] = useState('Required')
       const [isAddressOpen, setIsAddressOpen] = useState(false)
       const [isNoteOpen, setIsNoteOpen] = useState(false)
       const [note, setNote] = useState('Optional')
       const [delFeeData, setDelFeeData] = useState([]);
       const [loading, setLoading] = useState(true);


       const ToggleAddModal = () => {
        setIsAddressOpen(prev=> !prev)
       }

       const ToggleNoteModal = () => {
        setIsNoteOpen(prev=> !prev)
       }
       
        const openModal = () => {
            setIsOpenModal(prev => !prev)
        }

        const handleOpenIsEditOpen = () => {
            setIsOpenEditModal(prev => !prev)
        }   
    
        const fetchDeliveryFees = async () => {
            try {
                const response = await GetDeliveryApi(delId);
                setDeliveryAddress(response.data.isDeliveryAddressRequired ? 'Required' : 'Optional');
                setNote(response.data.isDeliveryNoteRequired ? 'Required' : 'Optional');
                const filteredFees = response.data.deliveryFees.filter(fee => fee.location && fee.fee);
                setDelFeeData(filteredFees);
                console.log(filteredFees);
            } catch (error) {
                console.log('Error fetching delivery fees:', error.message);
            }
            setLoading(false);
        }
    
        useEffect(() => {
            fetchDeliveryFees();
        }, []);
    
        const refreshDeliveryFees = () => {
            setLoading(true); 
            fetchDeliveryFees(); 
        }
        

    if (loading) {
        return (
        <View className="mt-10">
            <ActivityIndicator size="small" color="#3BB855" />
         </View>
        )
    }
    return ( 
        <View className=" mx-[20px] h-screen ">
            <View className="flex-">
           <View className=" mt-[20px] h-[206px] border border-[#EFEFEF] rounded-[10px] shadow-md bg-white">
            <View className="mx-[19px] my-[17px]  ">
               <CustomText className="text-[16px] font-[500] leading-[19.36px] "> Delivery Fields</CustomText>
               <View className=" ">
                <View className="mt-[20] border-b-[0.5px] py-[20] border-[#0000004D] ">
                    <View className="flex-row items-center justify-between ">
                        <View className="flex-row items-center ">
                            <Image source={mapImg}/>
                            <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] antialiased ml-[5px]">Delivery address</SmallText>
                        </View>
                        <Pressable onPress={ToggleAddModal} className="bg-[#F2F2F2] w-[98px] h-[31px] justify-evenly items-center rounded-[3px] flex-row">
                            <SmallText>{DeliveryAddress} </SmallText>
                            <Image source={PendinggImg}/>
                        </Pressable>
                    </View>
                </View>
                {isAddressOpen && (                                                                
                    <DeliveryAdddressModal
                    isAddressOpen={isAddressOpen}
                    setIsAddressOpen={setIsAddressOpen}
                    id={delId}
                    setDeliveryAddress={setDeliveryAddress}
                 />
                )}
               

                 <View className="flex-row items-center justify-between my-[20] ">
                    <View className="flex-row items-center ">
                        <Image source={mapImg}/>
                        <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] antialiased ml-[5px]">Delivery note</SmallText>
                    </View>
                    <Pressable onPress={ToggleNoteModal} className="bg-[#F2F2F2] w-[98px] h-[31px] justify-evenly items-center rounded-[3px] flex-row ">
                        <SmallText>{note} </SmallText>
                        <Image source={PendinggImg}/>
                    </Pressable>
                 </View>
            </View>
            </View>
          </View>
        </View>
        {isNoteOpen && (
           <DeliveryNoteModal
             isNoteOpen={isNoteOpen}
             setIsNoteOpen={setIsNoteOpen}
             setNote={setNote}
             id={delId}
           />
        )}


          <View className="bg-white shadow-md rounded-[10px] border border-[#EFEFEF] mt-[30px] min-h-[182px] ">
             <View className="mx-[19px] my-[19px] ">
               <CustomText className="text-[16px] font-[500] leading-[19.36px] ">Delivery Fees</CustomText>

               <View className="min-h-[91px] justify-between mt-[20px] ">
                  <SmallText className="leading-[21px] text-[#00000099] text-[14px]  ">Set up custom delivery fees for each location you deliver to.</SmallText>

                  {DeliveryAddress === 'Optional' || delFeeData && Object.keys(delFeeData).length === 0 ? (
                  <TouchableOpacity onPress={openModal} className="bg-[#F2F2F2] h-[31px] justify-center items-center rounded-[3px]  w-[148px]" >
                    <SmallText className="text-[#000000C7] text-[14px] leading-[16.94px] ">+ Add delivery fee</SmallText>
                  </TouchableOpacity>
                  ):( 
                  <FlatList
                    data={delFeeData}
                    keyExtractor={(item) => item._id}
                    renderItem={({item}) => (
                        <View className="flex-row justify-between items-center  border-b-[0.5px] border-[#0000004D] py-[15]" key={item._id}>
                        <SmallText className='text-[14px] leading-[16.94px] w-1/3'>{item.location}</SmallText>
                            <SmallText className="text-[12px] leading-[14.52px] w-1/3 text-center">₦{item.fee}</SmallText>
                            <View className="flex-row items-center space-x-2 w-1/3 justify-end">
                                <TouchableOpacity onPress={handleOpenIsEditOpen} className="bg-[#F5F5F5] h-[35px] w-[35px] rounded-full  justify-center items-center ">
                                    <Image source={EditIcon}/>
                                </TouchableOpacity>
                                <View className="bg-[#F5F5F5] h-[35px] w-[35px] rounded-full justify-center items-center">
                                    <Image source={DeleteIcon}/>
                                </View>
                            </View>
                        </View>
                    )}
                  />
                  )} 

               </View>
             </View>
          </View>

            {isOpenModal && (
                <View>
                    <AddDeliveryFeeModal
                     name='Add custom delivery fee'
                     isOpenModal={isOpenModal}
                     setIsOpenModal={setIsOpenModal}
                     id={delId}
                     refreshDeliveryFees={refreshDeliveryFees}
                     />
                </View>
            )}

            {isOpenEditModal && (
                <View>
                    <AddDeliveryFeeModal
                    name='Edit delivery fee'
                    isOpenModal={isOpenEditModal}
                    setIsOpenModal={setIsOpenEditModal}
                    id={delId}
                    refreshDeliveryFees={refreshDeliveryFees}
                     />
                </View>
            )}
          
       </View>
     );
}
 
export default UnpublishedDeliveryList;