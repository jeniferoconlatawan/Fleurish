import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import 'react-native-gesture-handler';

import HomeStack from './HomeStack';
import OrdersStack from './OrdersStack';
import DIYStack from './DIYStack';

import wfs from '../screens/wfs';
import pas from '../screens/pas';
import nos from '../screens/nos';
import hss from '../screens/hss';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#6BA368',
        tabBarInactiveTintColor: '#2F3E2F',
        tabBarStyle: {
          backgroundColor: '#FFF8F6',
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 5,
        },
        tabBarIcon: ({ color, size }) => {
          switch (route.name) {
            case 'HomeTab':
              return <Ionicons name="home" size={size} color={color} />;
            case 'Favorites':
              return <Ionicons name="heart-outline" size={size} color={color} />;
            case 'DIY':
              return <MaterialCommunityIcons name="flower" size={size} color={color} />;
            case 'Orders':
              return <FontAwesome5 name="clipboard-list" size={size} color={color} />;
            case 'Profile':
              return <MaterialIcons name="account-circle" size={size} color={color} />;
            case 'Notifications':
              return <Ionicons name="notifications-outline" size={size} color={color} />;
            case 'Help':
              return <Ionicons name="help-circle-outline" size={size} color={color} />;
            default:
              return null;
          }
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} />
      <Tab.Screen name="Favorites" component={wfs} />
      <Tab.Screen name="DIY" component={DIYStack} />
      <Tab.Screen name="Orders" component={OrdersStack} />
      <Tab.Screen name="Profile" component={pas} />
      <Tab.Screen name="Notifications" component={nos} />
      <Tab.Screen name="Help" component={hss} />
    </Tab.Navigator>
  );
}