// App.tsx
import 'react-native-url-polyfill/auto';
import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './navigation/RootNavigation';

import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';


export default function App() {
  useEffect(() => {
    // Example of meaningful useEffect (initial app setup or logging)
    console.log('Fleurish App Started 🌸');
  }, []);

  return (
    <View style={styles.container}>
      <NavigationContainer>
        <RootNavigation />
      </NavigationContainer>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F6', // Off-white background
  },
});