
import { Text,  } from "react-native";

const CustomText = ({children,  style, ...props}) => {
    return ( 
        <Text style={[{fontFamily:'Inter-Medium'}, style]} className=""  {...props}>
            {children}
        </Text>
        
     );
}
 
export default CustomText;