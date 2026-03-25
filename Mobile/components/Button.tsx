// components/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  type?: 'primary' | 'secondary' | 'accent';
}

export default function Button({ title, onPress, type = 'primary' }: ButtonProps) {
  return (
    <TouchableOpacity style={[styles.button, styles[type]]} onPress={onPress}>
      <Text style={[styles.text, type === 'secondary' && { color: '#2F3E2F' }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: '#6BA368', // Leaf Green
  },
  secondary: {
    backgroundColor: '#FFF8F6', // Off-white
    borderWidth: 1,
    borderColor: '#F0E0E0',
  },
  accent: {
    backgroundColor: '#FF6F61', // Coral
  },
  text: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});