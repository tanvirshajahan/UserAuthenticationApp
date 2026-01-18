import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  disabled?:boolean;
  buttonType?:string;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress, buttonStyle, textStyle,disabled = false,buttonType }) => {
    const btnbgcolor = () => {
      if(disabled){
        return "grey"
      } else if(buttonType=='cancel'){
        return 'red';
      } else {
         return '#007AFF';
      }
    }
  if(disabled){

  }
  return (
    <TouchableOpacity style={[styles.button,buttonStyle,{backgroundColor: btnbgcolor()}]}
      onPress={onPress} disabled={disabled}>
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CustomButton;