// navigation/OrdersStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ohs from '../screens/ohs';
import ccs from '../screens/ccs';

import { OrdersStackParamList } from '../types/navigator';

const Stack = createNativeStackNavigator<OrdersStackParamList>();

export default function OrdersStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFF8F6' },
        headerTintColor: '#2F3E2F',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="OrdersMain" component={ohs} options={{ title: 'Your Orders' }} />
      <Stack.Screen name="OrderDetail" component={ccs} options={{ title: 'Order Details' }} />
    </Stack.Navigator>
  );
}