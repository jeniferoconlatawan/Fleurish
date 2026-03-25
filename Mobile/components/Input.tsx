// components/Input.tsx
import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

interface InputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
}

export default function Input({ placeholder, value, onChangeText, secureTextEntry = false }: InputProps) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      placeholderTextColor="#6BA368"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#FFF8F6',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    marginBottom: 15,
    color: '#2F3E2F',
  },
});