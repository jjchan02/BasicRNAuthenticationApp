import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import theme from '../assets/theme';

interface PrimaryButtonProps {
  label?: string;
  onPress?: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<ViewStyle>;
}

const PrimaryButton = ({
  label,
  onPress,
  buttonStyle,
  labelStyle,
}: PrimaryButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, buttonStyle]}>
      <Text style={[styles.text, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
    padding: 15,
  },
  text: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
});

export default PrimaryButton;
