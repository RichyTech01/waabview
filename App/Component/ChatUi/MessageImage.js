import React from 'react';
import { View, Image } from 'react-native';

const MessageImage = (props) => {
    const { currentMessage } = props;
    return (
      <View >
        <Image
          source={{ uri: currentMessage.image }}
          style={{ width: 223, height: 207, borderRadius: 10 }}
        />
      </View>
    );
  };

export default MessageImage;

 