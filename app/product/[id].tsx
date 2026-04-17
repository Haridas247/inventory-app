import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '../../hooks/useTypedRedux';
import { removeProduct, updateProduct, updateQuantity } from '../../store/productSlice';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const product = useAppSelector((state) =>
    state.products.items.find((p) => p.id === id)
  );

  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(product?.name ?? '');
  const [editPrice, setEditPrice] = useState(product?.price.toString() ?? '');
  const [editQty, setEditQty] = useState(product?.quantity.toString() ?? '');
  const [editDesc, setEditDesc] = useState(product?.description ?? '');
  const [editThreshold, setEditThreshold] = useState(
    product?.lowStockThreshold.toString() ?? '5'
  );

  const isLowStock = useMemo(
    () => product && product.quantity <= product.lowStockThreshold,
    [product]
  );

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product?.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(removeProduct(id));
            router.back();
          },
        },
      ]
    );
  }, [dispatch, id, product?.name, router]);

  const handleQuickQty = useCallback(
    (delta: number) => {
      if (!product) return;
      const newQty = Math.max(0, product.quantity + delta);
      dispatch(updateQuantity({ id, quantity: newQty }));
    },
    [dispatch, id, product]
  );

  const handleSave = useCallback(() => {
    if (!product) return;
    const price = parseFloat(editPrice);
    const quantity = parseInt(editQty, 10);
    const lowStockThreshold = parseInt(editThreshold, 10);

    if (!editName.trim() || isNaN(price) || isNaN(quantity)) {
      Alert.alert('Validation', 'Please fill in all required fields correctly.');
      return;
    }

    dispatch(
      updateProduct({
        ...product,
        name: editName.trim(),
        price,
        quantity,
        lowStockThreshold: isNaN(lowStockThreshold) ? 5 : lowStockThreshold,
        description: editDesc.trim(),
      })
    );
    setEditing(false);
    Alert.alert('Saved', 'Product updated successfully.');
  }, [dispatch, product, editName, editPrice, editQty, editDesc, editThreshold]);

  if (!product) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Product not found.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backLink}>← Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Status Banner */}
      {isLowStock && (
        <View style={styles.lowStockBanner}>
          <Text style={styles.lowStockText}>
            ⚠️ Low stock — only {product.quantity} unit{product.quantity !== 1 ? 's' : ''} left
          </Text>
        </View>
      )}

      {/* Category + Name */}
      <View style={styles.card}>
        <View style={styles.categoryRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.category}</Text>
          </View>
          <Text style={styles.id}>ID: {product.id}</Text>
        </View>

        {editing ? (
          <TextInput
            style={styles.editInput}
            value={editName}
            onChangeText={setEditName}
            placeholder="Product name"
          />
        ) : (
          <Text style={styles.productName}>{product.name}</Text>
        )}

        {editing ? (
          <TextInput
            style={[styles.editInput, styles.textArea]}
            value={editDesc}
            onChangeText={setEditDesc}
            placeholder="Description"
            multiline
          />
        ) : (
          product.description ? (
            <Text style={styles.description}>{product.description}</Text>
          ) : null
        )}
      </View>

      {/* Quantity Control */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Stock Quantity</Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => handleQuickQty(-1)}
            disabled={editing}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          {editing ? (
            <TextInput
              style={styles.qtyInput}
              value={editQty}
              onChangeText={setEditQty}
              keyboardType="number-pad"
              textAlign="center"
            />
          ) : (
            <Text style={styles.qtyValue}>{product.quantity}</Text>
          )}
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => handleQuickQty(1)}
            disabled={editing}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.threshold}>
          Low stock alert below {product.lowStockThreshold} units
        </Text>
      </View>

      {/* Price */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Unit Price</Text>
        {editing ? (
          <TextInput
            style={styles.editInput}
            value={editPrice}
            onChangeText={setEditPrice}
            keyboardType="decimal-pad"
            placeholder="0.00"
          />
        ) : (
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        )}
        <Text style={styles.totalValue}>
          Total value: ${(product.price * product.quantity).toFixed(2)}
        </Text>
      </View>

      {editing && (
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Low Stock Threshold</Text>
          <TextInput
            style={styles.editInput}
            value={editThreshold}
            onChangeText={setEditThreshold}
            keyboardType="number-pad"
            placeholder="5"
          />
        </View>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        {editing ? (
          <>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>💾 Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setEditing(false)}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setEditing(true)}
            >
              <Text style={styles.editBtnText}>✏️ Edit Product</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
              <Text style={styles.deleteBtnText}>🗑 Delete</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <Text style={styles.createdAt}>
        Added {new Date(product.createdAt).toLocaleDateString()}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  content: { padding: 16, paddingBottom: 40 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { fontSize: 16, color: '#6b7280' },
  backLink: { color: '#6366f1', marginTop: 10, fontSize: 15 },
  lowStockBanner: {
    backgroundColor: '#fef3c7',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#fde68a',
  },
  lowStockText: { color: '#92400e', fontWeight: '600', fontSize: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: '#ede9fe',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: { color: '#6d28d9', fontWeight: '600', fontSize: 12 },
  id: { fontSize: 11, color: '#9ca3af' },
  productName: { fontSize: 22, fontWeight: '700', color: '#111827' },
  description: { fontSize: 14, color: '#6b7280', marginTop: 8 },
  cardLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  qtyBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 22, color: '#fff', fontWeight: '600', lineHeight: 26 },
  qtyValue: { fontSize: 36, fontWeight: '700', color: '#111827', minWidth: 60, textAlign: 'center' },
  qtyInput: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    minWidth: 80,
    borderBottomWidth: 2,
    borderColor: '#6366f1',
    textAlign: 'center',
  },
  threshold: { fontSize: 12, color: '#9ca3af', textAlign: 'center', marginTop: 10 },
  price: { fontSize: 28, fontWeight: '700', color: '#111827' },
  totalValue: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  editInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#f9fafb',
  },
  textArea: { minHeight: 72, paddingTop: 10, textAlignVertical: 'top' },
  actions: { gap: 10, marginTop: 4 },
  editBtn: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  editBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  deleteBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  deleteBtnText: { color: '#ef4444', fontSize: 15, fontWeight: '600' },
  saveBtn: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  cancelBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cancelBtnText: { color: '#6b7280', fontSize: 15, fontWeight: '600' },
  createdAt: {
    textAlign: 'center',
    fontSize: 12,
    color: '#d1d5db',
    marginTop: 12,
  },
});
