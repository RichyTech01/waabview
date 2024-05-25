import {Text } from "react-native";

const SmallText = ({children, style, ...props }) => {
    return ( 
        <Text className="Inter-Regular" style={[{fontFamily:'Inter-Regular'}, style]} {...props}>
            {children}
        </Text>
     );
}
 
export default SmallText;
