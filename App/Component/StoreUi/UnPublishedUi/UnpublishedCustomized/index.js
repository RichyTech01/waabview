import { useState, useEffect } from "react";
import {
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import SmallText from "../../../../Common/SmallText";
import PreviewStoreFront from "../../Published/PublishedCustomized/PreviewStoreFront";
import EditStoreLinkModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditStoreLinkModal";
import EditWelcomeMessageModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditWelcomeMessageModal";
import EditAboutStoreModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditAboutStoreModal";
import EditPhoneModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditPhoneModal";
import EmailAddressModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EmailAddressModal";
import EditWhatsapPhoneModal from "../../../../Modals/StoreModals/PublishedCustomizeModals/EditWhatsapPhoneModal";
import { GetStoreLinkApi } from "../../../../Api/Stores/UnpublishedStoreApi/StoreCustomized/EditStoreLinkApi";
const EditIcon = require("../../../../Assets/Icons/EditIcon.png");
const CopyIcon = require("../../../../Assets/Icons/CopyIcon.png");

const UnPublishedCustomize = ({ storefrontId }) => {
  const [isOpenEditWelcomeMessageModal, setIsOpenEditWelcomeMessageModal] =
    useState(false);
  const [isOpenEditStoreLinkModal, setIsOpenEditStoreLinkModal] =
    useState(false);
  const [isOpenEditAboutStoreModal, setIsOpenEditAboutStoreModal] =
    useState(false);
  const [isOpenEditPhoneModal, setIsOpenEditPhoneModal] = useState(false);
  const [isOpenEditEmailModal, setIsOpenEditEmailModal] = useState(false);
  const [isOpenEditWhatsapModal, setIsOpenEditWhatsapModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const [StoreLink, setStoreLink] = useState("");
  const [WelcomeMessage, setWelcomeMessage] = useState(
    "Your store&apos;s welcome message goes here"
  );
  const [AboutStore, setAboutStore] = useState("");

  const toggleEditWelcomeMessageModal = () => {
    setIsOpenEditWelcomeMessageModal((prevState) => !prevState);
  };

  const toggleEditStoreLinkModal = () => {
    setIsOpenEditStoreLinkModal((prevState) => !prevState);
  };

  const toggleEditAboutStoreModal = () => {
    setIsOpenEditAboutStoreModal((prevState) => !prevState);
  };

  const toggleEditPhoneModal = () => {
    setIsOpenEditPhoneModal((prevState) => !prevState);
  };

  const toggleEditEmailModal = () => {
    setIsOpenEditEmailModal((prevState) => !prevState);
  };

  const toggleEditWhatsapModal = () => {
    setIsOpenEditWhatsapModal((prevState) => !prevState);
  };

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const response = await GetStoreLinkApi(storefrontId);
        setStoreLink(response.data.storeLink);
        setWelcomeMessage(response.data.welcomeMessage);
        setAboutStore(response.data.about);
        console.log("errorr", response);
      } catch (error) {
        console.log(error, "error fetch");
      }
      setLoading(false);
    };
    fetchLink();
  }, [storefrontId]);

  if (loading) {
    return (
      <View className="mt-10">
        <ActivityIndicator size="small" color="#3BB855" />
      </View>
    );
  }
  return (
    <ScrollView
      className="mx-[20px] mt-[12px]"
      showsVerticalScrollIndicator={false}
    >
      <View className="pb-[30]">
        <PreviewStoreFront />

        <View className="my-[25] bg-[#E4E4E4] h-[50px] rounded-[7px]">
          <View className="flex-row justify-between items-center mx-[17px] my-auto">
            <SmallText className="text-[12px] leading-[14.52px] text-[#00000080]">
              shopfront.waabot.com/
              <SmallText className="text-black">{StoreLink}</SmallText>
            </SmallText>
            <View className="flex-row w-[82px] justify-between items-center">
              <TouchableOpacity
                onPress={toggleEditStoreLinkModal}
                className="w-[35px] h-[35px] rounded-full bg-[#F5F5F5] justify-center items-center"
              >
                <Image source={EditIcon} />
              </TouchableOpacity>
              <TouchableOpacity className="w-[35px] h-[35px] rounded-full bg-[#F5F5F5] justify-center items-center">
                <Image source={CopyIcon} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        {isOpenEditStoreLinkModal && (
          <EditStoreLinkModal
            isOpenEditStoreLinkModal={isOpenEditStoreLinkModal}
            setIsOpenEditStoreLinkModal={setIsOpenEditStoreLinkModal}
            id={storefrontId}
            setStoreLink={setStoreLink}
          />
        )}

        <View className="bg-[#00000026] h-[1] mb-[20]" />

        <View>
          <View className="justify-between min-h-[107px]">
            <View className="flex-row justify-between items-center">
              <View className="min-h-[41px] justify-between">
                <SmallText className="text-[14px] leading-[16.94px] text-[#00000080]">
                  Welcome message
                </SmallText>
                <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px]">
                  {WelcomeMessage}
                </SmallText>
              </View>
              <TouchableOpacity
                onPress={toggleEditWelcomeMessageModal}
                className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full justify-center items-center"
              >
                <Image source={EditIcon} />
              </TouchableOpacity>
            </View>
            {isOpenEditWelcomeMessageModal && (
              <EditWelcomeMessageModal
                isOpenEditWelcomeMessageModal={isOpenEditWelcomeMessageModal}
                setIsOpenEditWelcomeMessageModal={
                  setIsOpenEditWelcomeMessageModal
                }
                setWelcomeMessage={setWelcomeMessage}
                id={storefrontId}
              />
            )}

            <View className="flex-row justify-between items-center mt-[10]">
              <View className="min-h-[41px] justify-between">
                <SmallText className="text-[14px] leading-[16.94px] text-[#00000080]">
                  About your store
                </SmallText>
                <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px]">
                  {AboutStore}
                </SmallText>
              </View>
              <TouchableOpacity
                onPress={toggleEditAboutStoreModal}
                className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full justify-center items-center"
              >
                <Image source={EditIcon} />
              </TouchableOpacity>
            </View>
          </View>
          {isOpenEditAboutStoreModal && (
            <EditAboutStoreModal
              isOpenEditAboutStoreModal={isOpenEditAboutStoreModal}
              setIsOpenEditAboutStoreModal={setIsOpenEditAboutStoreModal}
              id={storefrontId}
              setAboutStore={setAboutStore}
            />
          )}

          <View className="bg-[#00000026] h-[1] my-[20]" />

          <View className="justify-between h-[173px] mb-24">
            <View className="flex-row justify-between items-center">
              <View className="h-[41px] justify-between">
                <SmallText className="text-[14px] leading-[16.94px] text-[#00000080]">
                  Phone number
                </SmallText>
                <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px]">
                  +2349164633296
                </SmallText>
              </View>
              <TouchableOpacity
                onPress={toggleEditPhoneModal}
                className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full justify-center items-center"
              >
                <Image source={EditIcon} />
              </TouchableOpacity>
            </View>
            {isOpenEditPhoneModal && (
              <EditPhoneModal
                isOpenEditPhoneModal={isOpenEditPhoneModal}
                setIsOpenEditPhoneModal={setIsOpenEditPhoneModal}
              />
            )}

            <View className="flex-row justify-between items-center">
              <View className="h-[41px] justify-between">
                <SmallText className="text-[14px] leading-[16.94px] text-[#00000080]">
                  Email address
                </SmallText>
                <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px]">
                  bankoleonaara72@gmail.com
                </SmallText>
              </View>
              <TouchableOpacity
                onPress={toggleEditEmailModal}
                className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full justify-center items-center"
              >
                <Image source={EditIcon} />
              </TouchableOpacity>
            </View>
            {isOpenEditEmailModal && (
              <EmailAddressModal
                isOpenEditEmailModal={isOpenEditEmailModal}
                setIsOpenEditEmailModal={setIsOpenEditEmailModal}
              />
            )}

            <View className="flex-row justify-between items-center">
              <View className="h-[41px] justify-between">
                <SmallText className="text-[14px] leading-[16.94px] text-[#00000080]">
                  WhatsApp
                </SmallText>
                <SmallText className="text-[#000000E5] text-[14px] leading-[16.94px]">
                  +2349164633296
                </SmallText>
              </View>
              <TouchableOpacity
                onPress={toggleEditWhatsapModal}
                className="bg-[#F5F5F5] w-[35px] h-[35px] rounded-full justify-center items-center"
              >
                <Image source={EditIcon} />
              </TouchableOpacity>
            </View>
          </View>
          {isOpenEditWhatsapModal && (
            <EditWhatsapPhoneModal
              isOpenEditWhatsapModal={isOpenEditWhatsapModal}
              setIsOpenEditWhatsapModal={setIsOpenEditWhatsapModal}
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default UnPublishedCustomize;
