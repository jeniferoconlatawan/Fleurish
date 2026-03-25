// ccs.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get('window');

const initialCart = [
  { id: '1', name: 'Rose Bouquet', price: 30, quantity: 1, image: require('../assets/flowers/rose.png') },
  { id: '2', name: 'Tulip Mix', price: 25, quantity: 2, image: require('../assets/flowers/tulip.png') },
];

const paymentMethods = ['Card', 'E-Wallet', 'Cash on Delivery'];

export default function ccs() {
  const [cart, setCart] = useState(initialCart);
  const [deliveryDate, setDeliveryDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('Card');

  const updateQuantity = (id: string, increment: boolean) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: increment ? item.quantity + 1 : Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoCode ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {/* Cart Items */}
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={item.image} style={styles.cartImage} />
            <View style={styles.cartInfo}>
              <Text style={styles.cartName}>{item.name}</Text>
              <Text style={styles.cartPrice}>${item.price}</Text>
              <View style={styles.quantityRow}>
                <TouchableOpacity onPress={() => updateQuantity(item.id, false)} style={styles.qtyBtn}>
                  <Text style={styles.qtyBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(item.id, true)} style={styles.qtyBtn}>
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Delivery Options */}
      <Text style={styles.sectionTitle}>Delivery Date</Text>
      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerBtn}>
        <Text style={styles.dateText}>{deliveryDate.toDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={deliveryDate}
          mode="date"
          display="default"
          onChange={(event, date) => {
            setShowDatePicker(false);
            if (date) setDeliveryDate(date);
          }}
        />
      )}

      {/* Promo Code */}
      <Text style={styles.sectionTitle}>Promo Code</Text>
      <TextInput
        placeholder="Enter promo code"
        value={promoCode}
        onChangeText={setPromoCode}
        style={styles.promoInput}
      />

      {/* Payment Method */}
      <Text style={styles.sectionTitle}>Payment Method</Text>
      <View style={styles.paymentRow}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method}
            style={[
              styles.paymentBtn,
              selectedPayment === method && styles.selectedPayment,
            ]}
            onPress={() => setSelectedPayment(method)}
          >
            <Text
              style={[
                styles.paymentText,
                selectedPayment === method && { color: '#fff', fontWeight: '600' },
              ]}
            >
              {method}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Order Summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryText}>Subtotal: ${subtotal.toFixed(2)}</Text>
        <Text style={styles.summaryText}>Discount: ${discount.toFixed(2)}</Text>
        <Text style={styles.summaryTextBold}>Total: ${total.toFixed(2)}</Text>
      </View>

      {/* Checkout Button */}
      <TouchableOpacity style={styles.checkoutBtn}>
        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </ScrollView>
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
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0E0E0',
  },
  cartImage: {
    width: 90,
    height: 90,
    borderRadius: 14,
    resizeMode: 'contain',
    marginRight: 10,
  },
  cartInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cartName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
  },
  cartPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FF6F61',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  qtyBtn: {
    backgroundColor: '#E8CFCF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: '600',
  },
  qtyText: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
    marginTop: 15,
    marginBottom: 5,
  },
  datePickerBtn: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    marginBottom: 10,
  },
  dateText: {
    fontSize: 16,
    color: '#2F3E2F',
  },
  promoInput: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    marginBottom: 10,
    fontSize: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  paymentBtn: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    alignItems: 'center',
  },
  selectedPayment: {
    backgroundColor: '#6BA368',
    borderColor: '#6BA368',
  },
  paymentText: {
    color: '#2F3E2F',
    fontWeight: '500',
  },
  summary: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    marginBottom: 20,
  },
  summaryText: {
    fontSize: 16,
    color: '#2F3E2F',
    marginBottom: 5,
  },
  summaryTextBold: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF6F61',
  },
  checkoutBtn: {
    backgroundColor: '#6BA368',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  checkoutText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});