import { Modal, View, Pressable,  } from "react-native";

import Input from "../../Common/TextInput";
import Button from "../../Common/button";
import SmallText from "../../Common/SmallText";


const AccoundOverView = ({overViewModal,setOverViewModal }) => {
    return ( 
        <Modal visible={overViewModal} onRequestClose={() => setOverViewModal(!overViewModal)} animationType="slide" transparent>
         <Pressable className="bg-[#0000004D] flex-1 justify-end" >
         <Pressable className="flex-1 " onPress={()=> setOverViewModal(!overViewModal)}></Pressable>
              <View className="bg-white h-[391px] rounded-t-[20px] ">
                  <Pressable className="bg-[#CACACA] w-[63px] h-[4px] mt-[14] mx-auto rounded-[3px] "></Pressable>
                 
                  
              </View>
       </Pressable>
  </Modal>
     );
}
 
export default AccoundOverView;