import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProducts } from '../../hooks/useProducts';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { AppHeader } from '../../components/common/AppHeader';
import { SearchBar } from '../../components/common/SearchBar';
import { ProductCard } from '../../components/cards/ProductCard';
import { LoadingState } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';
import { EmptyState } from '../../components/common/EmptyState';

export default function ProductsScreen() {
  const router = useRouter();
  const { subcategoryId } = useLocalSearchParams<{ subcategoryId: string }>();
  
  const { 
    products, 
    allProducts, 
    subcategory, 
    loading, 
    error, 
    searchQuery, 
    setSearchQuery, 
    refresh 
  } = useProducts(subcategoryId);

  return (
    <ScreenContainer scrollable={false} keyboardAvoiding={false}>
      <AppHeader title={subcategory?.name ?? 'Collection'} showBack={true} showCart={true} />
      
      {/* Local Subcategory search bar */}
      <View className="mt-2">
        <SearchBar 
          value={searchQuery} 
          onChangeText={setSearchQuery} 
          placeholder={`Search in ${subcategory?.name ?? 'this collection'}...`} 
        />
      </View>

      {loading ? (
        <LoadingState message="Fetching catalogue products..." />
      ) : error ? (
        <ErrorState onRetry={refresh} />
      ) : allProducts.length === 0 ? (
        <EmptyState 
          title="No Products Available" 
          message="There are currently no items under this collection." 
        />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperClassName="justify-between"
          contentContainerClassName="pb-8 px-6"
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            searchQuery.trim().length === 0 ? (
              <View className="mb-6">
                <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-gallerySecondary mb-1 font-bold">
                  CATALOGUE
                </Text>
                <Text className="text-[32px] leading-[38px] font-serif text-galleryPrimary mb-3 font-bold">
                  {subcategory?.name || 'Products'}
                </Text>
                <Text className="text-[14px] leading-[22px] text-galleryTextSecondary font-sans">
                  Select a product to view detailed properties, request quotations, and customize attributes.
                </Text>
              </View>
            ) : null
          }
          ListEmptyComponent={
            <EmptyState 
              title="No Match Found" 
              message={`We couldn't find any products matching "${searchQuery}".`} 
            />
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => router.push(`/products/${item.id}`)}
            />
          )}
        />
      )}
    </ScreenContainer>
  );
}
