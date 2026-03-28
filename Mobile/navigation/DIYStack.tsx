// navigation/DIYStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import diyIs from '../screens/diyIs';

import { DIYStackParamList } from '../types/navigator';

const Stack = createNativeStackNavigator<DIYStackParamList>();

export default function DIYStack() {
  return (
    <Stack.Navigator
     id="main-stack"
      screenOptions={{
        headerStyle: { backgroundColor: '#FFF8F6' },
        headerTintColor: '#2F3E2F',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="DIYMain" component={diyIs} options={{ title: 'DIY & Inspiration 🌿' }} />
    </Stack.Navigator>
  );
}