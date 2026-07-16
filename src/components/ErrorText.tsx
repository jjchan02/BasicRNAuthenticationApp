import React from 'react';
import { StyleSheet, Text } from 'react-native';

interface ErrorTextProps {
  message?: string;
}

const ErrorText = ({ message }: ErrorTextProps) => {
  if (!message) {
    return null;
  }
  return <Text style={styles.text}>{message}</Text>;
};

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    color: '#EF4444',
    marginTop: 4,
    marginBottom: 8,
    alignSelf: 'stretch',
  },
});

export default ErrorText;
