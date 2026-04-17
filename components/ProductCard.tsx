import React, { memo, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard = memo(({ product }: ProductCardProps) => {
  const router = useRouter();
  const isLowStock = product.quantity <= product.lowStockThreshold;

  const handlePress = useCallback(() => {
    router.push(`/product/${product.id}`);
  }, [product.id, router]);

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.75}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.category}</Text>
          </View>
        </View>
        <View style={styles.right}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <View style={[styles.qtyBadge, isLowStock && styles.qtyBadgeLow]}>
            <Text style={[styles.qty, isLowStock && styles.qtyLow]}>
              {product.quantity} in stock
            </Text>
          </View>
        </View>
      </View>
      {isLowStock && (
        <View style={styles.alertRow}>
          <Text style={styles.alertText}>⚠️ Low stock — below {product.lowStockThreshold} units</Text>
        </View>
      )}
    </TouchableOpacity>
  );
});

ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  info: { flex: 1, marginRight: 12 },
  name: { fontSize: 15, fontWeight: '600', color: '#111827' },
  badge: {
    backgroundColor: '#ede9fe',
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginTop: 5,
  },
  badgeText: { fontSize: 11, color: '#6d28d9', fontWeight: '600' },
  right: { alignItems: 'flex-end' },
  price: { fontSize: 15, fontWeight: '700', color: '#111827' },
  qtyBadge: {
    backgroundColor: '#d1fae5',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginTop: 5,
  },
  qtyBadgeLow: { backgroundColor: '#fee2e2' },
  qty: { fontSize: 11, color: '#065f46', fontWeight: '600' },
  qtyLow: { color: '#991b1b' },
  alertRow: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#fef3c7',
    paddingTop: 6,
  },
  alertText: { fontSize: 12, color: '#92400e' },
});

export default ProductCard;
