// nos.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const initialNotifications = [
  {
    id: '1',
    title: 'Spring Sale 20% Off!',
    description: 'Get your favorite bouquets at a discount.',
    image: require('../assets/flowers/sunflower.png'),
  },
  {
    id: '2',
    title: 'Order Delivered 🌸',
    description: 'Your Rose Bouquet has been delivered.',
    image: require('../assets/flowers/rose.png'),
  },
  {
    id: '3',
    title: 'New Arrivals 🌷',
    description: 'Check out the latest Tulip Mix.',
    image: require('../assets/flowers/tulip.png'),
  },
];

export default function nos() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const openNotification = (item: any) => {
    Alert.alert(item.title, item.description);
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.card} onPress={() => openNotification(item)}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Notifications & Offers</Text>
      {notifications.length === 0 ? (
        <Text style={styles.emptyText}>No notifications yet.</Text>
      ) : (
        <FlatList
          {...({} as any)}
          data={notifications}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F6',
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 16,
    color: '#6BA368',
    textAlign: 'center',
    marginTop: 50,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    padding: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  image: {
    width: width * 0.2,
    height: width * 0.2,
    resizeMode: 'contain',
    borderRadius: 14,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#2F3E2F',
  },
});