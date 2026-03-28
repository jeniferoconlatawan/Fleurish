// hes.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const categories = ['Occasion', 'Type', 'Price'];
const featuredFlowers = [
  { id: '1', name: 'Rose Bouquet', price: 30, image: require('../assets/flowers/rose.png') },
  { id: '2', name: 'Tulip Mix', price: 25, image: require('../assets/flowers/tulip.png') },
  { id: '3', name: 'Orchid Arrangement', price: 35, image: require('../assets/flowers/orchid.png') },
];
const promotions = [
  { id: '1', title: 'Spring Sale 20% Off', image: require('../assets/flowers/sunflower.png') },
  { id: '2', title: 'Buy 2 Roses Get 1 Free', image: require('../assets/flowers/rose.png') },
];

export default function hes({ navigation }: any) {
  const [search, setSearch] = useState('');

  const renderCategory = (cat: string) => (
    <TouchableOpacity key={cat} style={styles.categoryBtn}>
      <Text style={styles.categoryText}>{cat}</Text>
    </TouchableOpacity>
  );

  const renderFlower = ({ item }: any) => (
    <TouchableOpacity
      style={styles.flowerCard}
      onPress={() => navigation.navigate('ProductDetails', { flower: item })}
    >
      <Image source={item.image} style={styles.flowerImage} />
      <Text style={styles.flowerName}>{item.name}</Text>
      <Text style={styles.flowerPrice}>${item.price}</Text>
    </TouchableOpacity>
  );

  const renderPromotion = ({ item }: any) => (
    <View style={styles.promoCard}>
      <Image source={item.image} style={styles.promoImage} />
      <Text style={styles.promoText}>{item.title}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Search Bar */}
      <TextInput
        placeholder="Search flowers..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchBar}
      />

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
        {categories.map(renderCategory)}
      </ScrollView>

      {/* Featured Flowers */}
      <Text style={styles.sectionTitle}>Featured & Trending</Text>
      <FlatList
        {...({} as any)}
        data={featuredFlowers}
        renderItem={renderFlower}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.featuredList}
      />

      {/* Promotions */}
      <Text style={styles.sectionTitle}>Promotions & Offers</Text>
      <FlatList
        {...({} as any)}
        data={promotions}
        renderItem={renderPromotion}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.promoList}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F6',
    padding: 15,
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    fontSize: 16,
    marginBottom: 15,
  },
  categoriesRow: {
    marginBottom: 20,
  },
  categoryBtn: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F0E0E0',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  categoryText: {
    color: '#2F3E2F',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 10,
  },
  featuredList: {
    marginBottom: 20,
  },
  flowerCard: {
    width: width * 0.5,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    marginRight: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E0E0',
  },
  flowerImage: {
    width: '100%',
    height: width * 0.4,
    resizeMode: 'contain',
    borderRadius: 14,
    marginBottom: 8,
  },
  flowerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
  },
  flowerPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF6F61',
  },
  promoList: {
    marginBottom: 20,
  },
  promoCard: {
    width: width * 0.7,
    marginRight: 15,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0E0E0',
  },
  promoImage: {
    width: '100%',
    height: width * 0.35,
    resizeMode: 'cover',
  },
  promoText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    paddingHorizontal: 8,
    borderRadius: 8,
  },
});