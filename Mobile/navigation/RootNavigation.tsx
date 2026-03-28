// navigation/RootNavigation.tsx
import React from 'react';
import {  NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import sos from '../screens/sos';
import as from '../screens/as';


export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        id="main-stack"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={sos} />
        <Stack.Screen name="Auth" component={as} />
        <Stack.Screen name="Home" component={BottomTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}