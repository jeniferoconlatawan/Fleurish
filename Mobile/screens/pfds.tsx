// pfds.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

// Flower data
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
  { id: '10', family: 'Malvaceae', name: 'Hibiscus', price: 26, colors: ['Red', 'Pink'], image: require('../assets/flowers/hibiscus.png') },
  { id: '11', family: 'Oleaceae', name: 'Jasmine', price: 19, colors: ['White'], image: require('../assets/flowers/jasmine.png') },
  { id: '12', family: 'Lamiaceae', name: 'Lavender', price: 23, colors: ['Purple'], image: require('../assets/flowers/lavender.png') },
  { id: '13', family: 'Paeoniaceae', name: 'Peony', price: 35, colors: ['Pink', 'Red', 'White'], image: require('../assets/flowers/peony.png') },
  { id: '14', family: 'Hydrangeaceae', name: 'Hydrangea', price: 27, colors: ['Blue', 'Pink'], image: require('../assets/flowers/hydrangea.png') },
  { id: '15', family: 'Caryophyllaceae', name: 'Carnation', price: 20, colors: ['Red', 'Pink', 'White'], image: require('../assets/flowers/carnation.png') },
  { id: '16', family: 'Caryophyllaceae', name: 'Baby’s Breath', price: 18, colors: ['White'], image: require('../assets/flowers/babys_breath.png') },
  { id: '17', family: 'Araceae', name: 'Anthurium', price: 28, colors: ['Red', 'Pink'], image: require('../assets/flowers/anthurium.png') },
  { id: '18', family: 'Iridaceae', name: 'Gladiolus', price: 22, colors: ['Red', 'White', 'Pink'], image: require('../assets/flowers/gladiolus.png') },
  { id: '19', family: 'Iridaceae', name: 'Iris', price: 25, colors: ['Purple', 'Blue'], image: require('../assets/flowers/iris.png') },
  { id: '20', family: 'Amaryllidaceae', name: 'Daffodil', price: 18, colors: ['Yellow'], image: require('../assets/flowers/daffodil.png') },
];

export default function pfds() {
  const [selectedFlower, setSelectedFlower] = useState(flowers[0]);
  const [selectedColor, setSelectedColor] = useState(selectedFlower.colors[0]);
  const [availability, setAvailability] = useState(true);
  const [comment, setComment] = useState('');

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.family}>{selectedFlower.family}</Text>
      <Text style={styles.name}>{selectedFlower.name}</Text>
      <Image source={selectedFlower.image} style={styles.image} />

      <Text style={styles.price}>${selectedFlower.price}</Text>

      <Text style={styles.sectionTitle}>Choose Color</Text>
      <View style={styles.colorsRow}>
        {selectedFlower.colors.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorBtn,
              selectedColor === color && styles.selectedColor,
            ]}
            onPress={() => setSelectedColor(color)}
          >
            <Text style={styles.colorText}>{color}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Availability</Text>
      <TouchableOpacity
        style={[
          styles.availBtn,
          availability ? styles.available : styles.unavailable,
        ]}
        onPress={() => setAvailability(!availability)}
      >
        <Text style={styles.availText}>
          {availability ? 'Available' : 'Unavailable'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Comments / Notes</Text>
      <TextInput
        placeholder="Your special instructions or preferences"
        value={comment}
        onChangeText={setComment}
        style={styles.commentBox}
        multiline
      />

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.cartBtn}>
          <Text style={styles.cartBtnText}>Add to Cart 🛒</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.wishBtn}>
          <Text style={styles.wishBtnText}>Wishlist </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F6',
    padding: 20,
  },
  family: {
    fontSize: 16,
    color: '#6BA368',
    fontWeight: '600',
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 10,
  },
  image: {
    width: width * 0.9,
    height: width * 0.9,
    resizeMode: 'contain',
    borderRadius: 20,
    marginBottom: 10,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FF6F61',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 8,
    color: '#2F3E2F',
  },
  colorsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  colorBtn: {
    borderWidth: 1,
    borderColor: '#F0E0E0',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  selectedColor: {
    borderColor: '#6BA368',
    backgroundColor: '#6BA368',
  },
  colorText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2F3E2F',
  },
  availBtn: {
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 15,
  },
  available: {
    backgroundColor: '#6BA368',
  },
  unavailable: {
    backgroundColor: '#FF6F61',
  },
  availText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  commentBox: {
    borderWidth: 1,
    borderColor: '#F0E0E0',
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 20,
    minHeight: 80,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cartBtn: {
    flex: 0.48,
    backgroundColor: '#6BA368',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  wishBtn: {
    flex: 0.48,
    backgroundColor: '#FF6F61',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  wishBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});