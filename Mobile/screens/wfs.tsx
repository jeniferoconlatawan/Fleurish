// wfs.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const initialFavorites = [
  { id: '1', name: 'Rose Bouquet', price: 30, image: require('../assets/flowers/rose.png') },
  { id: '2', name: 'Tulip Mix', price: 25, image: require('../assets/flowers/tulip.png') },
  { id: '3', name: 'Orchid Arrangement', price: 35, image: require('../assets/flowers/orchid.png') },
];

export default function wfs() {
  const [favorites, setFavorites] = useState(initialFavorites);

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (item: any) => {
    Alert.alert('Added to Cart', `${item.name} has been added to your cart.`);
  };

  const shareItem = (item: any) => {
    Alert.alert('Share', `You can share ${item.name} with your friends.`);
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.cartBtn} onPress={() => addToCart(item)}>
          <Text style={styles.cartBtnText}>Add to Cart 🛒</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.removeBtn} onPress={() => removeFavorite(item.id)}>
          <Text style={styles.removeBtnText}>Remove ❌</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareBtn} onPress={() => shareItem(item)}>
          <Text style={styles.shareBtnText}>Share 📤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Favorites</Text>
      {favorites.length === 0 ? (
        <Text style={styles.emptyText}>No favorite items yet.</Text>
      ) : (
        <FlatList
          {...({} as any)}
          data={favorites}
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
  title: {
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
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
  },
  image: {
    width: width * 0.7,
    height: width * 0.5,
    resizeMode: 'contain',
    borderRadius: 14,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
    marginBottom: 5,
  },
  price: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF6F61',
    marginBottom: 10,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cartBtn: {
    flex: 1,
    backgroundColor: '#6BA368',
    paddingVertical: 10,
    borderRadius: 14,
    marginRight: 5,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  removeBtn: {
    flex: 1,
    backgroundColor: '#FF6F61',
    paddingVertical: 10,
    borderRadius: 14,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  removeBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  shareBtn: {
    flex: 1,
    backgroundColor: '#F7C59F',
    paddingVertical: 10,
    borderRadius: 14,
    marginLeft: 5,
    alignItems: 'center',
  },
  shareBtnText: {
    color: '#2F3E2F',
    fontWeight: '600',
  },
});