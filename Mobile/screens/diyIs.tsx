// diyIs.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Alert,
} from 'react-native';

const { width } = Dimensions.get('window');

const diyItems = [
  {
    id: '1',
    title: 'DIY Rose Bouquet 🌹',
    image: require('../assets/flowers/rose.png'),
    steps: ['Cut stems', 'Arrange roses', 'Wrap with ribbon', 'Display in vase'],
  },
  {
    id: '2',
    title: 'Tulip Mix Arrangement 🌷',
    image: require('../assets/flowers/tulip.png'),
    steps: ['Select tulips', 'Trim leaves', 'Arrange in pot', 'Add decorative stones'],
  },
  {
    id: '3',
    title: 'Orchid Care Tips 🌸',
    image: require('../assets/flowers/orchid.png'),
    steps: ['Water weekly', 'Provide sunlight', 'Fertilize monthly', 'Prune dead leaves'],
  },
];

export default function diyIs() {
  const openDIY = (item: any) => {
    Alert.alert(item.title, item.steps.map((s: string, i: number) => `${i + 1}. ${s}`).join('\n'));
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.card} onPress={() => openDIY(item)}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>Tap for step-by-step guide</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>DIY & Inspiration</Text>
      <FlatList
        {...({} as any)}
        data={diyItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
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
    width: width * 0.25,
    height: width * 0.25,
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
  subtitle: {
    fontSize: 14,
    color: '#6BA368',
  },
});