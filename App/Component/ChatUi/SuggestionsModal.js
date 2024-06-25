import React from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable } from 'react-native';

const SuggestionsModal = ({ showSuggestions, setShowSuggestions, suggestions, onSend }) => {
    const handleSuggestionPress = (suggestion) => {
        setShowSuggestions(false);
        onSend([
          {
            _id: Math.random().toString(),
            text: suggestion,
            createdAt: new Date(),
            user: { _id: 1, name: 'User' },
          },
        ]);
      };
    
      return(
        <Modal visible={showSuggestions} onDismiss={() => setShowSuggestions(showSuggestions)} transparent={true} animationType="slide">
          <Pressable className="flex-1 justify-end bottom-16 bg-[#0000004D] "  onPress={() => setShowSuggestions(false)}> 
          <View className=" bg-white rounded-t-[20px] pb-7">
          <View className="bg-[#CACACA] h-[4px] w-[63px] my-3 mx-auto rounded-[3px] "/>
            {suggestions.map((suggestion) => (
              <TouchableOpacity
                key={suggestion}
                className="mt-2 bg-[#C8FED3] rounded-[10px]  mx-[20] " 
                style={{alignSelf:'flex-end'}}
                onPress={() => handleSuggestionPress(suggestion)}
              >
                <Text className=" p-[10px] text-right rounded-[10px] text-[#000000CC] text-[12px] leading-[18px] ">{suggestion}</Text>
              </TouchableOpacity>
            ))}
            </View>
          </Pressable>
        </Modal>    
  );
};

export default SuggestionsModal;
