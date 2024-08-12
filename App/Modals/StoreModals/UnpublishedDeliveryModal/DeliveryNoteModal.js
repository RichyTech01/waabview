import { View, Modal, Pressable, SafeAreaView, Keyboard } from "react-native";
import CustomText from "../../../Common/CustomText";
import { DeliveryApi } from "../../../Api/Stores/UnpublishedStoreApi/StoreDeliveryApi";

const DeliveryNoteModal = ({ isNoteOpen, setIsNoteOpen, setNote, id }) => {

    const handleOptionSelect = async (option) => {
        const DeliveryNote = option === 'Required';

        setNote(option);
        setIsNoteOpen(false);

        try {
            const response = await DeliveryApi({ isDeliveryNoteRequired: DeliveryNote, id });
            console.log(response);

        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <Modal animationType="slide" transparent visible={isNoteOpen} onRequestClose={() => setIsNoteOpen(!isNoteOpen)}>
            <SafeAreaView className="flex-1">
                <Pressable className="bg-[#0000004D] flex-1 justify-end" onPress={() => Keyboard.dismiss()}>
                    <Pressable className="flex-1" onPress={() => setIsNoteOpen(!isNoteOpen)}></Pressable>
                    <View>
                        <View className="bg-white h-[141px] rounded-t-[20px]">
                            <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14px] mx-auto rounded-[3px]"></Pressable>
                            <View className="">
                                <Pressable onPress={() => handleOptionSelect('Required')} className="h-1/2 justify-center items-center border-b border-b-[#CACACA]">
                                    <CustomText>Required</CustomText>
                                </Pressable>
                                <Pressable onPress={() => handleOptionSelect('Optional')} className="h-1/2 justify-center items-center">
                                    <CustomText>Optional</CustomText>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </Pressable>
            </SafeAreaView>
        </Modal>
    );
}


export default DeliveryNoteModal;
