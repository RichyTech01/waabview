import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Bubble } from 'react-native-gifted-chat';
import { BlurView } from 'expo-blur';

const MessageBubble = (props) => {
  const { currentMessage, previousMessage, onLongPress, selectedMessageId } = props;
  const isSelected = currentMessage._id === selectedMessageId;

  const currentDate = new Date(currentMessage.createdAt);
  const previousDate = previousMessage ? new Date(previousMessage.createdAt) : null;

  const isToday = (date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const isYesterday = (date) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return date.getDate() === yesterday.getDate() &&
           date.getMonth() === yesterday.getMonth() &&
           date.getFullYear() === yesterday.getFullYear();
  };

  const formatDateHeader = (date) => {
    if (isToday(date)) {
      return "Today";
    } else if (isYesterday(date)) {
      return "Yesterday";
    } else {
      return date.toDateString();
    }
  };

  const showDateHeader = !previousDate || formatDateHeader(currentDate) !== formatDateHeader(previousDate);


  return (
    <View>
         {/* <BlurView 
             className="absolute top-0 left-0 right-0 bottom-0 "
             blurType="light"
             blurAmount={3}
             blurRadius={5}
           /> */}
       {showDateHeader && (
        <View style={{ alignItems: 'center', marginVertical: 10 }}>
          <Text style={{ color: '#00000080', fontSize: 10, lineHeight: 12.1 }}>{formatDateHeader(currentDate)}</Text>
        </View>
      )}
      
        <View >
        {currentMessage.image ? (
          <Bubble 
            wrapperStyle={{
              right:{
                backgroundColor:'none', 
                borderRadius:16,
                marginRight:20,
                marginVertical:5
              },
              left:{
                backgroundColor:'none',
                borderRadius:16,
                marginRight:20,
                marginVertical:5
              }
            }}
            timeTextStyle={{
              right: {
                display: 'none'
              },
              left: {
                display: 'none'
              }
            }}
               {...props}
               />

          ):(
            
          <Bubble
            {...props}
            wrapperStyle={{
              right: {
                backgroundColor: isSelected ? "blue" : "#C8F8D2",
                marginRight: 20,
                marginVertical:5,
                borderBottomRightRadius:0,
                borderTopRightRadius:10,
                borderTopLeftRadius:10,
                borderBottomLeftRadius:10,
              },
              left: {
                backgroundColor: isSelected ? "#FFDDC1" : "white",
                borderWidth: 1,
                borderColor: '#EFEFEF',
                marginLeft: 20,
                marginVertical:5,
              },
              
            }}
            textStyle={{
              right: {
                color: '#000000CC',
                fontSize: 12,
                lineHeight: 18
              }, 
              left: {
                color: '#000000E5',
                fontSize: 12,
                lineHeight: 18
              }
            }}
            timeTextStyle={{
              right: {
                display: 'none'
              },
              left: {
                display: 'none'
              }
            }}
          />
          )}
        </View>
    </View>
  );
};

export default MessageBubble;
