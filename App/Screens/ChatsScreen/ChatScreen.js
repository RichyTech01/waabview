import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import { GiftedChat } from 'react-native-gifted-chat';
import ChatHeader from '../../Component/ChatUi/ChatHeader';
import SuggestionsModal from '../../Component/ChatUi/SuggestionsModal';
import InputToolbar from '../../Component/ChatUi/InputToolbar';
import MessageImage from '../../Component/ChatUi/MessageImage';
import { Host } from 'react-native-portalize';
import MessageBubble from '../../Component/ChatUi/MessageBubble';
import { BlurView } from 'expo-blur';


const suggestions = ['Nice hearing from you, share more details about your complaints here.', 'Suggestion 2', 'Suggestion 3'];

const ChatScreen = ({ navigation, route }) => {
  const { name } = route.params;
  const [messages, setMessages] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [text, setText] = useState('');
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const messageRefs = useRef({});

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        createdAt: new Date(),
        text: `Hi ${name}, how can I help you?`,
        user: {
          _id: 2,
          name: 'sne',
        },
      },
      {
        _id: 2,
        createdAt: new Date(),
        text: `Hi ${name}, how can I help you?`,
        user: {
          _id: 1,
          name: 'sne',
        },
      },
    ]);
  }, []);

  const onSend = useCallback((newMessages = []) => {
    setMessages(previousMessages => [...previousMessages, ...newMessages]);
  }, []);

  const handleLongPress = (context, message) => {
    setSelectedMessageId(message._id);
  };

  const handleTextChange = (newText) => {
    setText(newText);
    if (newText.startsWith('/')) {
      setShowSuggestions(true);
    }
  };

  const renderMessage = (props) => {
    return (
      <View
        ref={(ref) => {
          if (ref && props.currentMessage._id === selectedMessageId) {
            messageRefs.current[props.currentMessage._id] = ref;
          }
        }}
      >
        <MessageBubble
          {...props}
          selectedMessageId={selectedMessageId}
          onLongPress={handleLongPress}
        />
      </View>
    );
  };

  return (
    <Host className="flex-1">
     
      <SafeAreaView className="flex-1 bg-white">
        <View className=' flex-1'>
          <View className='h-[6.7% border-b-[#EFEFEF] '>
            <ChatHeader navigation={navigation} name={name} />
          </View>
         
          <View className=" bg-[#E9FBFF]  flex-1">
              <BlurView 
                className="absolute h-scree top-0 left-0 right-0 bottom-0 "
                blurType="light"
                blurAmount={3}
                blurRadius={5}
           />
            <SuggestionsModal
              showSuggestions={showSuggestions}
              setShowSuggestions={setShowSuggestions}
              suggestions={suggestions}
              onSend={onSend}
            />

            <GiftedChat
              messages={messages}
              onSend={(messages) => onSend(messages)}
              user={{ _id: 1 }}
              renderInputToolbar={(props) => (
                <InputToolbar
                  text={text}
                  handleTextChange={handleTextChange}
                  setText={setText}
                  onSend={onSend}
                  {...props}
                />
              )}
              text={text}
              inverted={false}
              renderMessageImage={(props) => <MessageImage {...props} />}
              renderMessage={renderMessage}
            />
          </View>
        </View>
      </SafeAreaView>
    </Host>
  );
};

const styles = StyleSheet.create({
 
});

export default ChatScreen;


// selectedMessageId
{/* <PortalView
selectedMessage={selectedMessageId}
setSelectedMessage={setSelectedMessageId}
/> */}