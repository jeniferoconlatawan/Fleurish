// components/FlowerCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface FlowerCardProps {
  name: string;
  price: number;
  image: any;
  onPress?: () => void;
}

export default function FlowerCard({ name, price, image, onPress }: FlowerCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={image} style={styles.image} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>${price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    padding: 10,
    marginBottom: 15,
    alignItems: 'center',
    width: width * 0.42,
  },
  image: {
    width: '100%',
    height: width * 0.35,
    resizeMode: 'contain',
    borderRadius: 14,
    marginBottom: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2F3E2F',
    marginBottom: 5,
    textAlign: 'center',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF6F61',
  },
});