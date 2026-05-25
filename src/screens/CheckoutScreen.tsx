import React, { useState } from 'react';
import {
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
import { GradientButton } from '../components/GradientButton';
import { OrderSummaryCard } from '../components/OrderSummaryCard';
import { ScreenHeader } from '../components/ScreenHeader';
import { useCart } from '../context/CartContext';
import {
  isEmailConfigured,
  sendOrderConfirmation,
} from '../services/emailService';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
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
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <ScreenHeader
        title="Checkout"
        subtitle="We'll email your confirmation instantly"
        onBack={() => navigation.goBack()}
      />
      <View style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <OrderSummaryCard items={items} totalPrice={totalPrice} />

            <View style={styles.formSection}>
              <Text style={styles.formTitle}>Your details</Text>
              <Text style={styles.formHint}>
                Order confirmation will be sent to your email
              </Text>

              <FormInput
                label="Full name"
                icon="👤"
                placeholder="John Doe"
                value={name}
                onChangeText={setName}
                error={errors.name}
                autoCapitalize="words"
              />
              <FormInput
                label="Phone number"
                icon="📱"
                placeholder="+1 555 123 4567"
                value={phone}
                onChangeText={setPhone}
                error={errors.phone}
                keyboardType="phone-pad"
              />
              <FormInput
                label="Email"
                icon="✉️"
                placeholder="you@example.com"
                value={email}
                onChangeText={setEmail}
                error={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <GradientButton
              label="Place order & send email"
              onPress={handlePlaceOrder}
              loading={loading}
            />

            <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backText}>← Back to menu</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safe: {
    flex: 1,
    marginTop: -spacing.lg,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  formSection: {
    marginBottom: spacing.xl,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  formHint: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  backButton: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
  },
  backText: {
    color: colors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
});
