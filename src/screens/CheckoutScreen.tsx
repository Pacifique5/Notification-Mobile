import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormInput } from '../components/FormInput';
import { useCart } from '../context/CartContext';
import {
  isEmailConfigured,
  sendOrderConfirmation,
} from '../services/emailService';
import { colors } from '../theme/colors';
import { CustomerInfo, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  return phone.replace(/\D/g, '').length >= 8;
}

export function CheckoutScreen({ navigation }: Props) {
  const { items, totalPrice, clearCart } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const next: Partial<CustomerInfo> = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!validatePhone(phone)) next.phone = 'Enter a valid phone number';
    if (!validateEmail(email)) next.email = 'Enter a valid email address';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;

    if (!isEmailConfigured()) {
      Alert.alert(
        'Server not configured',
        'Set EXPO_PUBLIC_API_URL in .env and start the SMTP server (see README).',
        [{ text: 'OK' }]
      );
      return;
    }

    setLoading(true);
    try {
      const orderId = await sendOrderConfirmation(
        { name: name.trim(), phone: phone.trim(), email: email.trim() },
        items,
        totalPrice
      );
      clearCart();
      navigation.replace('Success', { orderId });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to send confirmation email';
      Alert.alert('Order failed', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Checkout</Text>
          <Text style={styles.subtitle}>
            Enter your details to receive an order confirmation by email
          </Text>

          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Your order</Text>
            {items.map((item) => (
              <View key={item.id} style={styles.summaryRow}>
                <Text style={styles.summaryItem}>
                  {item.emoji} {item.name} x{item.quantity}
                </Text>
                <Text style={styles.summaryPrice}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
            </View>
          </View>

          <FormInput
            label="Full name"
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
            error={errors.name}
            autoCapitalize="words"
          />
          <FormInput
            label="Phone number"
            placeholder="+1 555 123 4567"
            value={phone}
            onChangeText={setPhone}
            error={errors.phone}
            keyboardType="phone-pad"
          />
          <FormInput
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Pressable
            style={[styles.submitButton, loading && styles.submitDisabled]}
            onPress={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitText}>Place order & send email</Text>
            )}
          </Pressable>

          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back to menu</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 6,
    marginBottom: 24,
    lineHeight: 20,
  },
  summary: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryItem: {
    fontSize: 14,
    color: colors.text,
    flex: 1,
  },
  summaryPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },
  submitButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  submitDisabled: {
    opacity: 0.7,
  },
  submitText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  backButton: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 12,
  },
  backText: {
    color: colors.textMuted,
    fontSize: 15,
  },
});
