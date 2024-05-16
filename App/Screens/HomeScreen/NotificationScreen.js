import { View, Text, SafeAreaView, Modal, FlatList } from "react-native";
import { useState } from "react";


import RenderNotificationData from "../../DataRendering/NotificationDataRender.js/RenderNotificationData";
import Header from "../../Common/Header";



const NotificationScreen = () => {
    
    return (
            <SafeAreaView className="flex-1 bg-white ">
                <View>
                    <Header 
                      label={"Notifications"}
                    //   onPress={() => setOpenNotification(!openNotification)} 
                    />
                </View>

                <View>
                    <RenderNotificationData />
                </View>
            </SafeAreaView>
        // </Modal>

     );
}
 

export default NotificationScreen; 