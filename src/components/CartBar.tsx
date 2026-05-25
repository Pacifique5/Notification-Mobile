import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, gradients } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { shadows } from '../theme/shadows';

type Props = {
  itemCount: number;
  totalPrice: number;
  onCheckout: () => void;
};

export function CartBar({ itemCount, totalPrice, onCheckout }: Props) {
  const insets = useSafeAreaInsets();

  if (itemCount === 0) return null;

  return (
    <View style={[styles.outer, { paddingBottom: Math.max(insets.bottom, 12) }, shadows.cart]}>
      <View style={styles.container}>
        <View style={styles.left}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{itemCount}</Text>
          </View>
          <View>
            <Text style={styles.label}>
              {itemCount} item{itemCount !== 1 ? 's' : ''} in cart
            </Text>
            <Text style={styles.total}>${totalPrice.toFixed(2)}</Text>
          </View>
        </View>
        <Pressable onPress={onCheckout} style={({ pressed }) => pressed && styles.pressed}>
          <LinearGradient
            colors={[...gradients.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Checkout</Text>
            <Text style={styles.arrow}>→</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: 'transparent',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.dark,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: colors.textOnPrimary,
    fontWeight: '800',
    fontSize: 15,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  total: {
    color: colors.textOnPrimary,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
    letterSpacing: -0.5,
  },
  pressed: {
    opacity: 0.9,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    gap: spacing.xs,
  },
  buttonText: {
    color: colors.textOnPrimary,
    fontWeight: '700',
    fontSize: 16,
  },
  arrow: {
    color: colors.textOnPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
});
