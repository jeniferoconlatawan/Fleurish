// Mobile/navigation/BottomTabs.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from './HomeStack';
import OrdersStack from './OrdersStack';
import DIYStack from './DIYStack';
import wfs from '../screens/wfs';
import pas from '../screens/pas';
import nos from '../screens/nos';
import hss from '../screens/hss';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      id="main-tabs"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#6BA368',
        tabBarInactiveTintColor: '#2F3E2F',
        tabBarStyle: { height: 65, paddingBottom: 5 },
      }}
    >
    
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="home" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={wfs}
        options={{
          tabBarLabel: 'Favorites',
          tabBarIcon: ({ color }) => <Ionicons name="heart-outline" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="DIYTab"
        component={DIYStack}
        options={{
          tabBarLabel: 'DIY',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="flower" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrdersStack}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color }) => <FontAwesome5 name="clipboard-list" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={pas}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <MaterialIcons name="account-circle" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="NotificationsTab"
        component={nos}
        options={{
          tabBarLabel: 'Notifications',
          tabBarIcon: ({ color }) => <Ionicons name="notifications-outline" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="HelpTab"
        component={hss}
        options={{
          tabBarLabel: 'Help',
          tabBarIcon: ({ color }) => <Ionicons name="help-circle-outline" size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}