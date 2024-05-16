import { View, Switch, } from "react-native";
import { useState } from "react";

const ToggleSwitch = () => {

    const [isEnabled, setIsEnabled] = useState(false);
   
   const toggleSwitch = () => setIsEnabled(previousState => !previousState);     
   

    return ( 
        <View className="">
            <Switch
                trackColor="#32D74B"
                ios_backgroundColor="#D2D2D2"
                onValueChange={toggleSwitch}
                value={isEnabled}
                style={{ transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }],}} 
            />
        </View>
     );
}
 

export default ToggleSwitch;
