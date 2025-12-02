import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import {
  useGetProductsQuery,
  useGetFeaturedProductsQuery,
  useGetProductByIdQuery,
  Product,
} from "../api/productsApi";
import { useGetLibraryQuery } from "../api/libraryApi";

export default function ProductsScreen() {
  const { data: allProducts, isLoading: loadingAll, error: errorAll } =
    useGetProductsQuery();
  const {
    data: featuredProducts,
    isLoading: loadingFeatured,
    error: errorFeatured,
  } = useGetFeaturedProductsQuery();
  const { data: library, isLoading: loadingLibrary, error: errorLibrary } =
    useGetLibraryQuery();

  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null
  );
  const {
    data: selectedProduct,
    isLoading: loadingDetails,
    error: errorDetails,
  } = useGetProductByIdQuery(selectedProductId ?? 0, {
    skip: selectedProductId == null,
  });

  useEffect(() => {
    if (allProducts) {
      console.log("ALL PRODUCTS:", JSON.stringify(allProducts, null, 2));
    }
    if (featuredProducts) {
      console.log(
        "FEATURED PRODUCTS:",
        JSON.stringify(featuredProducts, null, 2)
      );
    }
    if (library) {
      console.log("LIBRARY:", JSON.stringify(library, null, 2));
    }
    if (selectedProduct) {
      console.log(
        "PRODUCT DETAILS:",
        JSON.stringify(selectedProduct, null, 2)
      );
    }
    if (errorAll) console.log("ERROR ALL PRODUCTS:", JSON.stringify(errorAll));
    if (errorFeatured)
      console.log("ERROR FEATURED PRODUCTS:", JSON.stringify(errorFeatured));
    if (errorLibrary)
      console.log("ERROR LIBRARY:", JSON.stringify(errorLibrary));
    if (errorDetails)
      console.log("ERROR PRODUCT DETAILS:", JSON.stringify(errorDetails));
  }, [
    allProducts,
    featuredProducts,
    library,
    selectedProduct,
    errorAll,
    errorFeatured,
    errorLibrary,
    errorDetails,
  ]);

  const renderProductItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productItem}
      onPress={() => setSelectedProductId(item.id)}
    >
      <Text style={styles.productName}>{item.name}</Text>
      {item.price != null && (
        <Text style={styles.productPrice}>₱{item.price}</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>All Products</Text>
      {loadingAll && <Text>Loading all products...</Text>}
      <FlatList
        data={allProducts ?? []}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderProductItem}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.title}>Featured Products</Text>
      {loadingFeatured && <Text>Loading featured products...</Text>}
      <FlatList
        data={featuredProducts ?? []}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderProductItem}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.title}>My Library</Text>
      {loadingLibrary && <Text>Loading library...</Text>}
      <FlatList
        data={library ?? []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <Text>{item.title}</Text>
          </View>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.title}>Selected Product Details</Text>
      {loadingDetails && selectedProductId != null && (
        <Text>Loading product details...</Text>
      )}
      {selectedProduct && (
        <View style={styles.detailsBox}>
          <Text style={styles.productName}>{selectedProduct.name}</Text>
          {selectedProduct.description && (
            <Text>{selectedProduct.description}</Text>
          )}
          {selectedProduct.price != null && (
            <Text style={styles.productPrice}>
              ₱{selectedProduct.price}
            </Text>
          )}
        </View>
      )}
      {!selectedProduct && !loadingDetails && (
        <Text>Tap a product to view details.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginVertical: 8 },
  productItem: {
    padding: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    minWidth: 120,
  },
  productName: { fontWeight: "bold" },
  productPrice: { marginTop: 4, color: "#0a8" },
  detailsBox: {
    marginTop: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
});
