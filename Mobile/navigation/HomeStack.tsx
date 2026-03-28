// navigation/HomeStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import hes from '../screens/hes';
import pfds from '../screens/pfds';
import { HomeStackParamList } from '../types/navigator';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator
     id="main-stack"
      screenOptions={{
        headerStyle: { backgroundColor: '#FFF8F6' },
        headerTintColor: '#2F3E2F',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="HomeMain" component={hes} options={{ title: 'Fleurish 🌸' }} />
      <Stack.Screen name="ProductDetail" component={pfds} options={{ title: 'Flower Details' }} />
    </Stack.Navigator>
  );
}