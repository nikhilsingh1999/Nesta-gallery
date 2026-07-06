import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSubcategories } from '../../hooks/useSubcategories';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { AppHeader } from '../../components/common/AppHeader';
import { SubcategoryCard } from '../../components/cards/SubcategoryCard';
import { LoadingState } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';
import { EmptyState } from '../../components/common/EmptyState';

export default function SubcategoriesScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  
  const { subcategories, category, loading, error, refresh } = useSubcategories(categoryId);

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title={category?.name ?? 'Catalogue'} showBack={true} showCart={true} />
      
      {loading ? (
        <LoadingState message="Loading catalog categories..." />
      ) : error ? (
        <ErrorState onRetry={refresh} />
      ) : subcategories.length === 0 ? (
        <EmptyState 
          title="No Categories Available" 
          message="There are no active subcategories configured for this collection." 
        />
      ) : (
        <FlatList
          data={subcategories}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperClassName="justify-between"
          contentContainerClassName="pb-8 px-6"
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View className="mt-6 mb-6">
              <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-gallerySecondary mb-1 font-bold">
                COLLECTION
              </Text>
              <Text className="text-[32px] leading-[38px] font-serif text-galleryPrimary mb-3 font-bold">{category?.name || 'Explore'}</Text>
              <Text className="text-[14px] leading-[22px] text-galleryTextSecondary font-sans">
                Select a subcategory to browse available designer products.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <SubcategoryCard
              subcategory={item}
              onPress={() => router.push(`/subcategories/${item.id}`)}
            />
          )}
        />
      )}
    </ScreenContainer>
  );
}
