// components/Card.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface CardProps {
  children: React.ReactNode;
}

export default function Card({ children }: CardProps) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', // Off-white card
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    padding: 15,
    marginBottom: 15,
  },
});