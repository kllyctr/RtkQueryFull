import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useGetCategoriesQuery } from "../api/categoriesApi";
import { useGetProductsQuery, Product } from "../api/productsApi";

export default function CategoriesScreen() {
  const { data: categories, isLoading, error } = useGetCategoriesQuery();

  useEffect(() => {
    if (categories) {
      console.log("CATEGORIES:", JSON.stringify(categories, null, 2));
    }
    if (error) {
      console.log("CATEGORIES ERROR:", JSON.stringify(error, null, 2));
    }
  }, [categories, error]);

  const {
    data: allProducts,
    isLoading: loadingProducts,
    error: errorProducts,
  } = useGetProductsQuery();

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (categories) {
      console.log("CATEGORIES:", JSON.stringify(categories, null, 2));
    }
    if (allProducts) {
      console.log("ALL PRODUCTS (for categories):", JSON.stringify(allProducts, null, 2));
    }
    if (error) console.log("CATEGORIES ERROR:", JSON.stringify(error, null, 2));
    if (errorProducts)
      console.log("PRODUCTS ERROR (categories view):", JSON.stringify(errorProducts, null, 2));
  }, [categories, allProducts, error, errorProducts]);

  const filteredProducts: Product[] = useMemo(() => {
    if (!allProducts || selectedCategoryId == null) return [];
    return allProducts.filter(
      (p) => p.category_id === selectedCategoryId
    );
  }, [allProducts, selectedCategoryId]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Product Categories</Text>
      {!!error && (
        <Text style={{ color: "red", marginBottom: 8 }}>
          Categories error. Check logs.
        </Text>
      )}
      {isLoading && <Text>Loading categories...</Text>}
      {error && <Text style={{ color: "red" }}>Categories error. Check logs.</Text>}

      <FlatList
        data={categories ?? []}
        horizontal
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryItem,
              item.id === selectedCategoryId && styles.categoryItemSelected,
            ]}
            onPress={() => setSelectedCategoryId(item.id)}
          >
            <Text
              style={
                item.id === selectedCategoryId
                  ? styles.categoryTextSelected
                  : styles.categoryText
              }
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.title}>Products in Category</Text>
      {loadingProducts && <Text>Loading products...</Text>}
      {selectedCategoryId == null && (
        <Text>Select a category to view products.</Text>
      )}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <Text style={styles.productName}>{item.name}</Text>
            {item.price != null && (
              <Text style={styles.productPrice}>₱{item.price}</Text>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1 },
  title: { fontSize: 18, fontWeight: "bold", marginVertical: 8 },
  categoryItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#0a8",
    marginRight: 8,
  },
  categoryItemSelected: {
    backgroundColor: "#0a8",
  },
  categoryText: { color: "#0a8" },
  categoryTextSelected: { color: "white" },
  productItem: {
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
  },
  productName: { fontWeight: "bold" },
  productPrice: { marginTop: 4, color: "#0a8" },
});
