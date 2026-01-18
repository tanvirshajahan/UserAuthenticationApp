import React, { useState } from 'react';
import { TextInput, StyleSheet, TextInputProps, View, Text, TouchableOpacity, Image } from 'react-native';

interface CustomTextInputProps extends TextInputProps {
  label?: string;
  isPassword?:boolean;
}
const ICONS = {
    eyeClose: require('../assets/icons/eyeCloseVector.png'),
    eyeOpen: require('../assets/icons/eyeOpenVector.png'),
  };
const CustomTextInput: React.FC<CustomTextInputProps> = ({ label,isPassword=false, ...props }) => {
      const [showPassword, setShowPassword] = useState(!isPassword);

  return (
     <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View> 
        <TextInput
          style={styles.input}
          placeholderTextColor="#888"
          secureTextEntry={!showPassword}
          {...props}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(prev => !prev)}
            style={styles.toggleButton}
          >
            <Image
              source={showPassword ? ICONS.eyeOpen : ICONS.eyeClose}
              style={styles.pwEyeIcon}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
    },
    label: {
        marginBottom: 5,
        fontWeight: 'bold',
        fontSize: 14,
    },
    input: {
        height: 45,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 16,
        flexDirection: 'row',
        alignItems: 'center',
        color:'black'

    },
    pwEyeIcon: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    toggleButton: {
        position: 'absolute',
        right: 12,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        width: 32,
    },
});

export default CustomTextInput;
