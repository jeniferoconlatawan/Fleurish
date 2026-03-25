// pas.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

export default function pas() {
  const [user, setUser] = useState({
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '+63 912 345 6789',
  });

  const editProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing feature coming soon!');
  };

  const manageAddresses = () => {
    Alert.alert('Manage Addresses', 'Address management feature coming soon!');
  };

  const managePayments = () => {
    Alert.alert('Payment Methods', 'Payment methods feature coming soon!');
  };

  const appSettings = () => {
    Alert.alert('App Settings', 'Settings feature coming soon!');
  };

  return (
    <ScrollView style={styles.container}>
      {/* User Info */}
      <View style={styles.userInfo}>
        <Image
          source={require('../assets/profile.jpg')}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.phone}>{user.phone}</Text>
      </View>

      {/* Options */}
      <View style={styles.options}>
        <TouchableOpacity style={styles.optionBtn} onPress={editProfile}>
          <Text style={styles.optionText}>Edit Profile ✏️</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionBtn} onPress={manageAddresses}>
          <Text style={styles.optionText}>Manage Addresses 🏠</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionBtn} onPress={managePayments}>
          <Text style={styles.optionText}>Payment Methods 💳</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionBtn} onPress={appSettings}>
          <Text style={styles.optionText}>Notifications & Settings ⚙️</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F6',
    padding: 15,
  },
  userInfo: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: '#2F3E2F',
    marginBottom: 3,
  },
  phone: {
    fontSize: 14,
    color: '#2F3E2F',
  },
  options: {
    marginTop: 10,
  },
  optionBtn: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
  },
});