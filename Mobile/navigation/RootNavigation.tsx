// navigation/RootNavigation.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import sos from '../screens/sos';
import as from '../screens/as';
import BottomTabs from './BottomTabs';

import { RootStackParamList } from '../types/navigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigation() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={sos} />
      <Stack.Screen name="Auth" component={as} />
      <Stack.Screen name="Home" component={BottomTabs} />
    </Stack.Navigator>
  );
}