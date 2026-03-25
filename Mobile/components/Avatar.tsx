// components/Avatar.tsx
import React from 'react';
import { Image, StyleSheet } from 'react-native';

interface AvatarProps {
  source: any;
  size?: number;
}

export default function Avatar({ source, size = 80 }: AvatarProps) {
  return <Image source={source} style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]} />;
}

const styles = StyleSheet.create({
  avatar: {
    resizeMode: 'cover',
  },
});