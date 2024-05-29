// PhoneNumberInput.js
import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';


const PhoneNumberInput = () => {
  const [countryCode, setCountryCode] = useState('NG');
  const [phoneNumber, setPhoneNumber] = useState('');

  const onSelectCountry = (country) => {
    setCountryCode(country.cca2);
  };

  return (
    <View style={styles.container}>
      <PhoneInput
        initialCountry={countryCode.toLowerCase()}
        value={phoneNumber}
        onChangePhoneNumber={setPhoneNumber}
        style={styles.phoneInput}
      />
      <CountryPicker
        countryCode={countryCode}
        withFilter
        withFlag
        withCountryNameButton={false}
        withCallingCode
        onSelect={onSelectCountry}
        containerButtonStyle={styles.countryPicker}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
  },
  phoneInput: {
    flex: 1,
    marginRight: 10,
  },
  countryPicker: {
    alignSelf: 'center',
  },
});

export default PhoneNumberInput;
