import { View, Image, ScrollView, TouchableOpacity} from "react-native";
import { useState } from "react";

import CustomText from "../../../../Common/CustomText";
import SmallText from "../../../../Common/SmallText";

import EditStoreLinkModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditStoreLinkModal";
import EditWelcomeMessageModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditWelcomeMessageModal";
import PreviewStoreFront from "./PreviewStoreFront";
import EditAboutStoreModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditAboutStoreModal"
import EditPhoneModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditPhoneModal";
import EmailAddressModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EmailAddressModal";
import EditWhatsapPhoneModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditWhatsapPhoneModal";

const EDitIcon = require('../../../../Assets/Icons/EditIcon.png')
const CopyIcon = require('../../../../Assets/Icons/CopyIcon.png')


const PublishedCustomizeList = () => {

   const [isOpenEditWelcomeMessageModal, setIsOpenEditWelcomeMessageModal] = useState(false);
   const [isOpenEditStoreLinkModal, setIsOpenEditStoreLinkModal] = useState(false);
   const [isOpenEditAboutStoreModal, setIsOpenEditAboutStoreModal] = useState(false);
   const [isOpenEditPhoneModal, setIsOpenEditPhoneModal] = useState(false);
   const [isOpenEditEmailModal, setIsOpenEditEmailModal] = useState(false);
   const [isOpenEditWhatsapModal, setIsOpenEditWhatsapModal] = useState(false);


   const HandleOpenEditWelcomeMessage = () => {
      setIsOpenEditWelcomeMessageModal(!isOpenEditWelcomeMessageModal)
   }

   const HandleOpenEditStoreLinkModal = () => {
      setIsOpenEditStoreLinkModal(!isOpenEditStoreLinkModal)
   }
   const HandleOpenEditAboutStoreModal = () => {
      setIsOpenEditAboutStoreModal(!isOpenEditAboutStoreModal)
   }
   const HandleOpenEditPhoneModal = () => {
      setIsOpenEditPhoneModal(!isOpenEditPhoneModal)
   }
   const HandleOpenEmailModal = () => {
      setIsOpenEditEmailModal(!isOpenEditEmailModal)
   }
   const HandleOpenEditWhatsap = () => {
      setIsOpenEditWhatsapModal(!isOpenEditWhatsapModal)
   }


    return ( 
        <ScrollView className="mx-[20px] mt-[12px] " showsVerticalScrollIndicator={false}>
         <View className="pb-[30]">

         <PreviewStoreFront />

          <View className="my-[25] bg-[#E4E4E4] h-[50px] rounded-[7px]  ">
              <View className="flex-row justify-between items-center mx-[17px] my-auto">  
                   <SmallText className='text-[12px] leading-[14.52px] text-[#00000080] '>shopfront.waabot.com/<SmallText className="text-black ">levi-interiors</SmallText> </SmallText>
                  <View className="flex-row w-[82px] justify-between items-center">
                     <TouchableOpacity onPress={HandleOpenEditStoreLinkModal} className="w-[35px] h-[35px] rounded-full bg-[#F5F5F5] justify-center items-center  ">
                        <Image source={EDitIcon} />
                     </TouchableOpacity>
                     <TouchableOpacity className="w-[35px] h-[35px] rounded-full bg-[#F5F5F5] justify-center items-center  ">
                        <Image source={CopyIcon} />
                     </TouchableOpacity>                
                 </View>
              </View>
          </View>
          {isOpenEditStoreLinkModal && (
            <EditStoreLinkModal 
              isOpenEditStoreLinkModal={isOpenEditStoreLinkModal}
              setIsOpenEditStoreLinkModal={setIsOpenEditStoreLinkModal}
            />
          )}

          <View className="bg-[#00000026] h-[1] mb-[20]"/>

          <View >
            <View className="justify-between min-h-[107px] ">
              <View className="flex-row justify-between items-center ">
                <View className="min-h-[41px] justify-between ">
                   <SmallText className="text-[14px] leading-[16.94px] text-[#00000080] ">Welcome message</SmallText>
                    <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] ">Your store&apos;s welcome message goes here</SmallText>
                 </View>

                <TouchableOpacity onPress={HandleOpenEditWelcomeMessage} className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full  justify-center items-center ">
                   <Image source={EDitIcon}/>
                </TouchableOpacity>
              </View>

              {isOpenEditWelcomeMessageModal && (
                <EditWelcomeMessageModal 
                  isOpenEditWelcomeMessageModal={isOpenEditWelcomeMessageModal}
                  setIsOpenEditWelcomeMessageModal={setIsOpenEditWelcomeMessageModal}
               />
              )}
             

              <View className="flex-row justify-between items-center mt-[10]">
                <View className="min-h-[41px] justify-between ">
                   <SmallText className="text-[14px] leading-[16.94px] text-[#00000080] ">About your store </SmallText>
                    <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] ">Your store&apos;s welcome message goes here</SmallText>
                 </View>
                <TouchableOpacity onPress={HandleOpenEditAboutStoreModal} className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full  justify-center items-center ">
                   <Image source={EDitIcon}/>
                </TouchableOpacity>
              </View>
              </View>

              {isOpenEditAboutStoreModal && (
                 <EditAboutStoreModal
                   isOpenEditAboutStoreModal={isOpenEditAboutStoreModal}
                   setIsOpenEditAboutStoreModal={setIsOpenEditAboutStoreModal}
                 />
              )}


               <View className="bg-[#00000026] h-[1] my-[20]"/>

              <View className=" justify-between h-[173px] mb-24">
              <View className="flex-row justify-between items-center ">
                <View className="h-[41px] justify-between ">
                   <SmallText className="text-[14px] leading-[16.94px] text-[#00000080] ">Phone number </SmallText>
                    <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] ">+2349164633296</SmallText>
                 </View>
                <TouchableOpacity onPress={HandleOpenEditPhoneModal} className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full  justify-center items-center ">
                   <Image source={EDitIcon}/>
                </TouchableOpacity>
              </View>

              {isOpenEditPhoneModal && (
                 <EditPhoneModal 
                   isOpenEditPhoneModal={isOpenEditPhoneModal}
                   setIsOpenEditPhoneModal={setIsOpenEditPhoneModal}
                 />
              )}



              <View className="flex-row justify-between items-center ">
                <View className="h-[41px] justify-between ">
                   <SmallText className="text-[14px] leading-[16.94px] text-[#00000080] ">Email address </SmallText>
                    <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] ">bankoleonaara72@gmail.com</SmallText>
                 </View>
                <TouchableOpacity onPress={HandleOpenEmailModal} className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full  justify-center items-center ">
                   <Image source={EDitIcon}/>
                </TouchableOpacity>
              </View>

              {isOpenEditEmailModal && (
                 <EmailAddressModal
                    isOpenEditEmailModal={isOpenEditEmailModal}
                    setIsOpenEditEmailModal={setIsOpenEditEmailModal}
                 />
              )}

              
              <View className="flex-row justify-between items-center ">
                <View className="h-[41px] justify-between ">
                   <SmallText className="text-[14px] leading-[16.94px] text-[#00000080] "> Whatsapp</SmallText>
                    <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px] ">+2349164633296</SmallText>
                 </View>
                <TouchableOpacity onPress={HandleOpenEditWhatsap} className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full  justify-center items-center ">
                   <Image source={EDitIcon}/>
                </TouchableOpacity>
              </View>
              </View>
          </View>

          {isOpenEditWhatsapModal && (
            <EditWhatsapPhoneModal
              isOpenEditWhatsapModal={isOpenEditWhatsapModal}
              setIsOpenEditWhatsapModal={setIsOpenEditWhatsapModal}
            />
          )}

        </View>
       </ScrollView>
     );
}
 
export default PublishedCustomizeList;