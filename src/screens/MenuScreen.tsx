import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CartBar } from '../components/CartBar';
import { FoodCard } from '../components/FoodCard';
import { ScreenHeader } from '../components/ScreenHeader';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/menu';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Menu'>;

const CATEGORIES = ['All', ...new Set(MENU_ITEMS.map((i) => i.category))];

export function MenuScreen({ navigation }: Props) {
  const { addItem, totalItems, totalPrice } = useCart();
  const [category, setCategory] = useState('All');

  const filteredItems = useMemo(
    () =>
      category === 'All'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((i) => i.category === category),
    [category]
  );

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <ScreenHeader
        badge="Food App"
        title="Delicious bites"
        subtitle="Fresh meals delivered to your inbox — order in seconds"
      />
      <View style={styles.safe}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          style={styles.chipsScroll}
        >
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setCategory(cat)}
              style={[styles.chip, category === cat && styles.chipActive]}
            >
              <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>
                {cat}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FoodCard item={item} onAdd={() => addItem(item)} />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />

        <CartBar
          itemCount={totalItems}
          totalPrice={totalPrice}
          onCheckout={() => navigation.navigate('Checkout')}
        />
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
  chipsScroll: {
    maxHeight: 48,
    marginBottom: spacing.md,
  },
  chips: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.textOnPrimary,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 120,
    paddingTop: spacing.sm,
  },
});
