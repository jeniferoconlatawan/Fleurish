// hss.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

const faqs = [
  {
    id: '1',
    question: 'How do I track my order?',
    answer: 'Go to Orders tab and select your order to see delivery status.',
  },
  {
    id: '2',
    question: 'How can I apply a promo code?',
    answer: 'During checkout, enter your promo code in the promo code field.',
  },
  {
    id: '3',
    question: 'Can I change my delivery address?',
    answer: 'Yes, edit your address in the Profile -> Manage Addresses section.',
  },
];

export default function hss() {
  const contactSupport = () => {
    Alert.alert('Contact Support', 'Email: support@fleurish.com\nPhone: +63 912 345 6789');
  };

  const openFAQ = (item: any) => {
    Alert.alert(item.question, item.answer);
  };

  const renderFAQ = ({ item }: any) => (
    <TouchableOpacity style={styles.faqCard} onPress={() => openFAQ(item)}>
      <Text style={styles.faqQuestion}>{item.question}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Help & Support</Text>

      {/* Contact Support */}
      <TouchableOpacity style={styles.contactBtn} onPress={contactSupport}>
        <Text style={styles.contactText}>📞 Contact Support</Text>
      </TouchableOpacity>

      {/* FAQ Section */}
      <Text style={styles.sectionHeader}>Frequently Asked Questions</Text>
      <FlatList
        {...({} as any)}
        data={faqs}
        renderItem={renderFAQ}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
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
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 15,
  },
  contactBtn: {
    backgroundColor: '#6BA368',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  contactText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2F3E2F',
    marginBottom: 10,
  },
  faqCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0E0E0',
    marginBottom: 12,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F3E2F',
  },
});