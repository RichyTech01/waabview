import { View, Switch, } from "react-native";

const ToggleSwitch = ({isPhysical, setIsPhysical}) => {

    const toggleSwitch = () => setIsPhysical(previousState => !previousState);     

    return ( 
        <View className="">
            <Switch
                trackColor="#32D74B"
                ios_backgroundColor="#D2D2D2"
                onValueChange={toggleSwitch}
                value={isPhysical}
                style={{ transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }],}} 
            />
        </View>
     );
}
 

export default ToggleSwitch;
