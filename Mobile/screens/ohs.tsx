// ohs.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const initialOrders = [
  { id: '1', name: 'Rose Bouquet', date: '2026-03-20', status: 'Delivered', total: 30 },
  { id: '2', name: 'Tulip Mix', date: '2026-03-22', status: 'In Transit', total: 50 },
  { id: '3', name: 'Orchid Arrangement', date: '2026-03-23', status: 'Pending', total: 35 },
];

export default function ohs() {
  const [orders, setOrders] = useState(initialOrders);

  const reorder = (order: any) => {
    Alert.alert('Reorder', `You have reordered ${order.name}`);
  };

  const viewInvoice = (order: any) => {
    Alert.alert('Invoice', `Order: ${order.name}\nTotal: $${order.total}\nStatus: ${order.status}`);
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.orderCard}>
      <View style={styles.orderInfo}>
        <Text style={styles.orderName}>{item.name}</Text>
        <Text style={styles.orderDate}>{item.date}</Text>
        <Text style={[styles.orderStatus, getStatusColor(item.status)]}>{item.status}</Text>
        <Text style={styles.orderTotal}>${item.total}</Text>
      </View>
      <View style={styles.orderActions}>
        <TouchableOpacity style={styles.invoiceBtn} onPress={() => viewInvoice(item)}>
          <Text style={styles.invoiceText}>Invoice 📄</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reorderBtn} onPress={() => reorder(item)}>
          <Text style={styles.reorderText}>Reorder 🔄</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  function getStatusColor(status: string) {
    switch (status) {
      case 'Delivered':
        return { color: '#6BA368' }; // Leaf Green
      case 'In Transit':
        return { color: '#FF6F61' }; // Coral
      case 'Pending':
        return { color: '#FFA500' }; // Soft Orange
      default:
        return { color: '#2F3E2F' }; // Charcoal
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Orders</Text>
      {orders.length === 0 ? (
        <Text style={styles.emptyText}>No orders yet.</Text>
      ) : (
        <FlatList
          data={orders}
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
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    padding: 15,
    marginBottom: 15,
  },
  orderInfo: {
    marginBottom: 10,
  },
  orderName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
  },
  orderDate: {
    fontSize: 14,
    color: '#2F3E2F',
    marginVertical: 2,
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6F61',
    marginTop: 2,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  invoiceBtn: {
    flex: 1,
    backgroundColor: '#F7C59F',
    paddingVertical: 10,
    borderRadius: 14,
    marginRight: 5,
    alignItems: 'center',
  },
  invoiceText: {
    color: '#2F3E2F',
    fontWeight: '600',
  },
  reorderBtn: {
    flex: 1,
    backgroundColor: '#6BA368',
    paddingVertical: 10,
    borderRadius: 14,
    marginLeft: 5,
    alignItems: 'center',
  },
  reorderText: {
    color: '#fff',
    fontWeight: '600',
  },
});