import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppSelector } from '../../hooks/useTypedRedux';
import StatCard from '../../components/StatCard';
import ProductCard from '../../components/ProductCard';

export default function DashboardScreen() {
  const router = useRouter();
  const products = useAppSelector((state) => state.products.items);

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalValue = products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    const lowStock = products.filter(
      (p) => p.quantity <= p.lowStockThreshold
    );
    const outOfStock = products.filter((p) => p.quantity === 0);
    return { totalProducts, totalValue, lowStock, outOfStock };
  }, [products]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Inventory Overview</Text>
        <Text style={styles.subtitle}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>

      {/* Stat Cards */}
      <View style={styles.statsRow}>
        <StatCard
          label="Products"
          value={stats.totalProducts}
          color="#6366f1"
          icon="📦"
        />
        <StatCard
          label="Total Value"
          value={`$${stats.totalValue.toFixed(0)}`}
          color="#10b981"
          icon="💰"
        />
        <StatCard
          label="Low Stock"
          value={stats.lowStock.length}
          color="#f59e0b"
          icon="⚠️"
        />
      </View>

      {/* Out of Stock alert */}
      {stats.outOfStock.length > 0 && (
        <View style={styles.alertBox}>
          <Text style={styles.alertTitle}>
            🚨 {stats.outOfStock.length} item(s) OUT OF STOCK
          </Text>
          <Text style={styles.alertSub}>Tap to view inventory</Text>
        </View>
      )}

      {/* Low Stock Section */}
      {stats.lowStock.length > 0 && (
        <>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>⚠️ Low Stock Alerts</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/inventory')}>
              <Text style={styles.seeAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          {stats.lowStock.slice(0, 5).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </>
      )}

      {stats.lowStock.length === 0 && (
        <View style={styles.allGood}>
          <Text style={styles.allGoodIcon}>✅</Text>
          <Text style={styles.allGoodText}>All products are well-stocked!</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  content: { paddingBottom: 32 },
  header: {
    backgroundColor: '#6366f1',
    padding: 20,
    paddingTop: 24,
    paddingBottom: 28,
  },
  greeting: { fontSize: 22, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 13, color: '#c7d2fe', marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    marginTop: -14,
    marginBottom: 16,
  },
  alertBox: {
    backgroundColor: '#fef2f2',
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  alertTitle: { fontSize: 14, fontWeight: '700', color: '#991b1b' },
  alertSub: { fontSize: 12, color: '#b91c1c', marginTop: 2 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
    marginTop: 4,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  seeAll: { fontSize: 13, color: '#6366f1', fontWeight: '600' },
  allGood: { alignItems: 'center', marginTop: 40 },
  allGoodIcon: { fontSize: 48, marginBottom: 8 },
  allGoodText: { fontSize: 16, color: '#6b7280', fontWeight: '500' },
});
