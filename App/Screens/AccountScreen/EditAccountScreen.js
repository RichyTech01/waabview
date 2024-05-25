import { View,  SafeAreaView  } from "react-native";

import CustomText from "../../Common/CustomText";
import SmallText from "../../Common/SmallText";
import Input from "../../Common/TextInput";
import Button from "../../Common/button";
import Header from "../../Common/Header";


const EditAccountScreen = () => {
    return ( 
     <SafeAreaView className="flex-1 bg-white ">
           <View>
              <Header label={"Edit account details "}/>
          </View> 

          <View className="mt-[30px] mx-auto h-[124px] justify-between">
             <View className="rounded-full bg-green-300 h-[100px] w-[100px] mx-auto "></View>
             <SmallText className=" ">Change photo</SmallText>
          </View>

          <View className="h-[244px] justify-between mt-[30]">
              <Input 
                 label={"Name"}
                 placeholder={"Name"}
              />

              <View>
                <Input 
                  label={"Email"}
                  placeholder={"email"}
                />
              </View>
              
              <Input 
                label={"Phone number"}
                placeholder={"phone number"}
              />
          </View>
           <View className="mt-[]">
              <Button name={"Update details"}/>
           </View>
     </SafeAreaView>
      
     );
}
 
export default EditAccountScreen;