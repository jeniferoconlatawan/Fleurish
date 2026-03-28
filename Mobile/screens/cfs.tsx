// cfs.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';

type Flower = {
  id: string;
  family: string;
  name: string;
  price: number;
  colors: string[];
  image: any;
};

const { width } = Dimensions.get('window');

const flowers = [
  { id: '1', family: 'Rosaceae', name: 'Rose', price: 25, colors: ['Red', 'Pink', 'White'], image: require('../assets/flowers/rose.png') },
  { id: '2', family: 'Liliaceae', name: 'Tulip', price: 20, colors: ['Yellow', 'Pink', 'Purple'], image: require('../assets/flowers/tulip.png') },
  { id: '3', family: 'Liliaceae', name: 'Lily', price: 22, colors: ['White', 'Orange'], image: require('../assets/flowers/lily.png') },
  { id: '4', family: 'Orchidaceae', name: 'Orchid', price: 30, colors: ['Purple', 'Pink'], image: require('../assets/flowers/orchid.png') },
  { id: '5', family: 'Asteraceae', name: 'Sunflower', price: 18, colors: ['Yellow'], image: require('../assets/flowers/sunflower.png') },
  { id: '6', family: 'Asteraceae', name: 'Daisy', price: 15, colors: ['White', 'Yellow'], image: require('../assets/flowers/daisy.png') },
  { id: '7', family: 'Asteraceae', name: 'Chrysanthemum', price: 28, colors: ['Red', 'Yellow', 'White'], image: require('../assets/flowers/chrysanthemum.png') },
  { id: '8', family: 'Asteraceae', name: 'Gerbera', price: 24, colors: ['Pink', 'Red', 'Orange'], image: require('../assets/flowers/gerbera.png') },
  { id: '9', family: 'Asteraceae', name: 'Marigold', price: 12, colors: ['Orange', 'Yellow'], image: require('../assets/flowers/marigold.png') },
  // Add remaining flowers here
];

const families = ['All', 'Rosaceae', 'Liliaceae', 'Orchidaceae', 'Asteraceae'];

export default function cfs({ navigation }: any) {
  const [selectedFamily, setSelectedFamily] = useState('All');

  const filteredFlowers =
    selectedFamily === 'All'
      ? flowers
      : flowers.filter((f) => f.family === selectedFamily);

  const renderItem = ({ item }: { item: Flower }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => navigation.navigate('ProductDetails', { flower: item })}
  >
    <Image source={item.image} style={styles.image} />
    <Text style={styles.name}>{item.name}</Text>
    <Text style={styles.price}>${item.price}</Text>
  </TouchableOpacity>
);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter by Family</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
        {families.map((fam) => (
          <TouchableOpacity
            key={fam}
            style={[
              styles.filterBtn,
              selectedFamily === fam && styles.selectedFilter,
            ]}
            onPress={() => setSelectedFamily(fam)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFamily === fam && styles.selectedFilterText,
              ]}
            >
              {fam}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

   <FlatList<Flower>
      {...({} as any)}
      data={filteredFlowers}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={2}
     contentContainerStyle={styles.list} // ✅ TS now accepts this
      showsVerticalScrollIndicator={false}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F6',
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 10,
  },
  filterRow: {
    marginBottom: 15,
  },
  filterBtn: {
    borderWidth: 1,
    borderColor: '#F0E0E0',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  selectedFilter: {
    backgroundColor: '#6BA368',
    borderColor: '#6BA368',
  },
  filterText: {
    fontSize: 14,
    color: '#2F3E2F',
  },
  selectedFilterText: {
    color: '#fff',
    fontWeight: '600',
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    margin: 5,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E0E0',
  },
  image: {
    width: (width - 50) / 2,
    height: (width - 50) / 2,
    resizeMode: 'contain',
    borderRadius: 14,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
  },
  price: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF6F61',
  },
});