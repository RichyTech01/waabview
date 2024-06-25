import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Portal } from 'react-native-portalize';

const PortalView = ({ selectedMessage, messageCoordinates, setSelectedMessage }) => {
  if (!selectedMessage) {
    return null;
  }

  return (
    <Portal>
      <View style={[styles.container, { top: messageCoordinates?.y }]} >
        <Text>{selectedMessage.text}</Text>
      </View>
    </Portal>
  );
};


const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    elevation: 5,
    shadowColor: 'black',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
  },
});

export default PortalView;
