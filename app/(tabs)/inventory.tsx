import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';
import { useAppSelector } from '../../hooks/useTypedRedux';
import { useFilterStore } from '../../store/filterStore';
import { useDebounce } from '../../hooks/useDebounce';
import SearchBar from '../../components/SearchBar';
import CategoryFilter from '../../components/CategoryFilter';
import ProductCard from '../../components/ProductCard';
import { Product, Category } from '../../types';

const BATCH_SIZE = 10;

export default function InventoryScreen() {
  const products = useAppSelector((state) => state.products.items);
  const { search, category, setSearch, setCategory } = useFilterStore();
  const debouncedSearch = useDebounce(search, 300);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);

  // Memoized filtered list
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        debouncedSearch.length === 0 ||
        p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, debouncedSearch, category]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const handleLoadMore = useCallback(() => {
    if (loadingMore || visibleCount >= filteredProducts.length) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + BATCH_SIZE);
      setLoadingMore(false);
    }, 600);
  }, [loadingMore, visibleCount, filteredProducts.length]);

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearch(text);
      setVisibleCount(BATCH_SIZE);
    },
    [setSearch]
  );

  const handleCategorySelect = useCallback(
    (cat: Category) => {
      setCategory(cat);
      setVisibleCount(BATCH_SIZE);
    },
    [setCategory]
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => <ProductCard product={item} />,
    []
  );

  const keyExtractor = useCallback((item: Product) => item.id, []);

  const ListHeader = useCallback(
    () => (
      <View>
        <SearchBar value={search} onChangeText={handleSearchChange} />
        <CategoryFilter selected={category} onSelect={handleCategorySelect} />
        <Text style={styles.count}>
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </Text>
      </View>
    ),
    [search, category, filteredProducts.length, handleSearchChange, handleCategorySelect]
  );

  const ListFooter = useCallback(
    () =>
      loadingMore ? (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color="#6366f1" />
          <Text style={styles.footerText}>Loading more…</Text>
        </View>
      ) : null,
    [loadingMore]
  );

  const ListEmpty = useCallback(
    () => (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text style={styles.emptyText}>No products found</Text>
        <Text style={styles.emptySub}>Try adjusting your search or filter</Text>
      </View>
    ),
    []
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={visibleProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        ListEmptyComponent={ListEmpty}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  list: { paddingBottom: 24 },
  count: {
    fontSize: 12,
    color: '#9ca3af',
    marginHorizontal: 16,
    marginBottom: 4,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
  },
  footerText: { fontSize: 13, color: '#6b7280' },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 40, marginBottom: 8 },
  emptyText: { fontSize: 16, fontWeight: '600', color: '#374151' },
  emptySub: { fontSize: 13, color: '#9ca3af', marginTop: 4 },
});
