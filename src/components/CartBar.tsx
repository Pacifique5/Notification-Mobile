import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  itemCount: number;
  totalPrice: number;
  onCheckout: () => void;
};

export function CartBar({ itemCount, totalPrice, onCheckout }: Props) {
  if (itemCount === 0) return null;

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>{itemCount} item{itemCount !== 1 ? 's' : ''} in cart</Text>
        <Text style={styles.total}>${totalPrice.toFixed(2)}</Text>
      </View>
      <Pressable style={styles.button} onPress={onCheckout}>
        <Text style={styles.buttonText}>Checkout →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.text,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  label: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  total: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 2,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
