import React from 'react';
import { Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useCategories } from '../hooks/useCategories';
import { useFeaturedProducts } from '../hooks/useFeaturedProducts';
import { ScreenContainer } from '../components/layout/ScreenContainer';
import { AppHeader } from '../components/common/AppHeader';
import { SearchBar } from '../components/common/SearchBar';
import { ProductCard } from '../components/cards/ProductCard';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import { EmptyState } from '../components/common/EmptyState';

export default function HomeScreen() {
  const router = useRouter();
  
  // Custom hooks for fetching data
  const { categories, loading: catLoading, error: catError, refresh: refreshCats } = useCategories();
  const { 
    featuredProducts, 
    searchResults, 
    loading: prodLoading, 
    error: prodError, 
    searchQuery, 
    setSearchQuery,
    refresh: refreshProds 
  } = useFeaturedProducts();

  const handleRefresh = () => {
    refreshCats();
    refreshProds();
  };

  const isLoading = catLoading || prodLoading;
  const isError = catError || prodError;

  // Render search results view
  const renderSearchResults = () => {
    if (searchResults.length === 0) {
      return (
        <EmptyState 
          title="No Products Found" 
          message={`We couldn't find any products matching "${searchQuery}".`} 
        />
      );
    }

    return (
      <View className="pb-8">
        <Text className="text-[26px] leading-[32px] font-serif text-galleryPrimary font-bold mb-4 mx-6">
          Search Results ({searchResults.length})
        </Text>
        <View className="flex-row flex-wrap justify-between px-6 pb-8">
          {searchResults.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={() => router.push(`/products/${product.id}`)}
            />
          ))}
        </View>
      </View>
    );
  };

  // Render normal homepage contents
  const renderHomeContent = () => {
    return (
      <View>
        {/* Editorial Hero Banner */}
        <View className="h-[300px] mx-6 rounded-md overflow-hidden relative mb-8 shadow-md">
          <Image
            source={{ uri: 'https://res.cloudinary.com/gjceeqq6/image/upload/v1783172637/nesta-admin/images_dorzzw.jpg' }} // Use premium furniture img
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
            transition={300}
            cachePolicy="disk"
          />
          <View className="absolute top-0 left-0 right-0 bottom-0 bg-[#171615]/45" />
          <View className="absolute bottom-6 left-6 right-6">
            <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-galleryAccent mb-1.5 font-bold">
              AUTUMN COLLECTION 2026
            </Text>
            <Text className="text-[26px] leading-[32px] font-serif text-white mb-4 font-bold">
              Bespoke Spaces & Craftsmanship
            </Text>
            <TouchableOpacity 
              className="self-start border border-white px-4 py-2 rounded-sm"
              onPress={() => router.push('/categories')}
            >
              <Text className="text-[12px] font-sans-medium text-white uppercase tracking-[0.5px] font-medium">
                Explore Catalogues
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Collections Section */}
        <View className="mx-6 mb-4">
          <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-gallerySecondary mb-1 font-bold">
            DISCOVER
          </Text>
          <View className="flex-row justify-between items-baseline">
            <Text className="text-[26px] leading-[32px] font-serif text-galleryPrimary font-bold">
              Curated Collections
            </Text>
            <TouchableOpacity onPress={() => router.push('/categories')}>
              <Text className="text-[12px] font-sans-medium text-galleryTextSecondary underline">
                See All
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="pl-6 pr-3 pb-6"
        >
          {categories.slice(0, 4).map((category) => (
            <TouchableOpacity
              key={category.id}
              className="w-[140px] h-[180px] rounded-md overflow-hidden mr-3 relative shadow-sm"
              onPress={() => router.push(`/categories/${category.id}`)}
              activeOpacity={0.9}
            >
              <Image
                source={{ uri: category.imageUrl }}
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
                transition={200}
                cachePolicy="disk"
              />
              <View className="absolute top-0 left-0 right-0 bottom-0 bg-[#171615]/25" />
              <View className="absolute bottom-3 left-3 right-3">
                <Text className="text-[16px] leading-[24px] font-serif text-white font-bold">
                  {category.name}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Products Section */}
        <View className="mx-6 mb-4">
          <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-gallerySecondary mb-1 font-bold">
            CURATED PIECES
          </Text>
          <View className="flex-row justify-between items-baseline">
            <Text className="text-[26px] leading-[32px] font-serif text-galleryPrimary font-bold">
              Featured Showroom
            </Text>
          </View>
        </View>

        {featuredProducts.length === 0 ? (
          <EmptyState title="No featured products available" />
        ) : (
          <View className="flex-row flex-wrap justify-between px-6 pb-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => router.push(`/products/${product.id}`)}
              />
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <ScreenContainer scrollable={true} keyboardAvoiding={false}>
      <AppHeader showBack={false} showCart={true} />
      
      {/* Search bar is prominent at the top */}
      <View className="mt-2">
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      {isLoading ? (
        <LoadingState message="Curating digital showroom..." />
      ) : isError ? (
        <ErrorState onRetry={handleRefresh} />
      ) : searchQuery.trim().length > 0 ? (
        renderSearchResults()
      ) : (
        renderHomeContent()
      )}
    </ScreenContainer>
  );
}
