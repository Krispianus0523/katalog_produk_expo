import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import axios from "axios";
import { COLORS } from "@/constants/colors";
import CategoryItem from "@/components/CategoryItem";
import ProductCard, { Product } from "@/components/ProductCard";

const CATEGORIES = ["All", "beauty", "fragrances", "furniture", "groceries", "laptops", "smartphones"];

const ProductCatalogScreen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [category, setCategory] = useState<string>("All");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let url = "https://dummyjson.com/products";
      if (category !== "All") {
        url = `https://dummyjson.com/products/category/${category}`;
      }
      const response = await axios.get(url);
      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  const handleChangeCategory = (newCategory: string) => {
    setCategory(newCategory);
  };

  const renderHeader = () => {
    return (
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>Katalog Toko Online</Text>
        <Text style={styles.sectionTitle}>Kategori</Text>
        <View style={styles.categoryContainer}>
          <FlatList
            horizontal
            data={CATEGORIES}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <CategoryItem
                category={item}
                selectedCategory={category}
                onSelectCategory={handleChangeCategory}
              />
            )}
          />
        </View>
        <Text style={styles.sectionTitle}>Daftar Produk</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background || '#121212'} />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <ProductCard product={item} />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Tidak ada produk ditemukan.</Text>
            </View>
          ) : null
        }
        ListFooterComponent={
          loading ? (
            <ActivityIndicator size="large" color={COLORS.primary || '#007AFF'} style={{ marginTop: 20 }} />
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default ProductCatalogScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background || '#121212',
  },
  headerSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.textPrimary || '#fff',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.textPrimary || '#fff',
    marginBottom: 12,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  cardContainer: {
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    color: COLORS.textSecondary || '#aaa',
    fontSize: 16,
  },
});
