import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch } from '../../hooks/useTypedRedux';
import { addProduct } from '../../store/productSlice';
import CategoryFilter from '../../components/CategoryFilter';
import { Category, CATEGORIES } from '../../types';

interface FormState {
  name: string;
  price: string;
  quantity: string;
  lowStockThreshold: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  price: '',
  quantity: '',
  lowStockThreshold: '5',
  description: '',
};

export default function AddProductScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [category, setCategory] = useState<Category>('Electronics');

  const updateField = useCallback(
    (field: keyof FormState) => (value: string) =>
      setForm((prev) => ({ ...prev, [field]: value })),
    []
  );

  const handleSubmit = useCallback(() => {
    if (!form.name.trim()) {
      Alert.alert('Validation', 'Product name is required.');
      return;
    }
    const price = parseFloat(form.price);
    const quantity = parseInt(form.quantity, 10);
    const lowStockThreshold = parseInt(form.lowStockThreshold, 10);

    if (isNaN(price) || price < 0) {
      Alert.alert('Validation', 'Enter a valid price.');
      return;
    }
    if (isNaN(quantity) || quantity < 0) {
      Alert.alert('Validation', 'Enter a valid quantity.');
      return;
    }

    dispatch(
      addProduct({
        id: Date.now().toString(),
        name: form.name.trim(),
        category,
        price,
        quantity,
        lowStockThreshold: isNaN(lowStockThreshold) ? 5 : lowStockThreshold,
        description: form.description.trim(),
        createdAt: new Date().toISOString(),
      })
    );

    Alert.alert('Success', `"${form.name}" added to inventory!`, [
      {
        text: 'Add Another',
        onPress: () => {
          setForm(INITIAL_FORM);
          setCategory('Electronics');
        },
      },
      {
        text: 'Go to Inventory',
        onPress: () => router.push('/(tabs)/inventory'),
      },
    ]);
  }, [form, category, dispatch, router]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionLabel}>Product Name *</Text>
        <TextInput
          style={styles.input}
          value={form.name}
          onChangeText={updateField('name')}
          placeholder="e.g. Wireless Mouse"
          placeholderTextColor="#9ca3af"
        />

        <Text style={styles.sectionLabel}>Category</Text>
        <CategoryFilter
          selected={category}
          onSelect={(cat) => {
            if (cat !== 'All') setCategory(cat as Exclude<Category, 'All'>);
          }}
        />

        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.sectionLabel}>Price ($) *</Text>
            <TextInput
              style={styles.input}
              value={form.price}
              onChangeText={updateField('price')}
              placeholder="0.00"
              placeholderTextColor="#9ca3af"
              keyboardType="decimal-pad"
            />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.sectionLabel}>Quantity *</Text>
            <TextInput
              style={styles.input}
              value={form.quantity}
              onChangeText={updateField('quantity')}
              placeholder="0"
              placeholderTextColor="#9ca3af"
              keyboardType="number-pad"
            />
          </View>
        </View>

        <Text style={styles.sectionLabel}>Low Stock Threshold</Text>
        <TextInput
          style={styles.input}
          value={form.lowStockThreshold}
          onChangeText={updateField('lowStockThreshold')}
          placeholder="5"
          placeholderTextColor="#9ca3af"
          keyboardType="number-pad"
        />

        <Text style={styles.sectionLabel}>Description (optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.description}
          onChangeText={updateField('description')}
          placeholder="Brief product description…"
          placeholderTextColor="#9ca3af"
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>➕ Add to Inventory</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setForm(INITIAL_FORM)}
        >
          <Text style={styles.secondaryButtonText}>Reset Form</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  content: { padding: 16, paddingBottom: 40 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#111827',
  },
  textArea: { minHeight: 80, paddingTop: 11 },
  row: { flexDirection: 'row', gap: 12 },
  halfField: { flex: 1 },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  secondaryButton: {
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  secondaryButtonText: { color: '#6b7280', fontSize: 15, fontWeight: '600' },
});
