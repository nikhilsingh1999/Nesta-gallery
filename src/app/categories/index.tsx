import React from 'react';
import { Text, View, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useCategories } from '../../hooks/useCategories';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { AppHeader } from '../../components/common/AppHeader';
import { CategoryCard } from '../../components/cards/CategoryCard';
import { LoadingState } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';
import { EmptyState } from '../../components/common/EmptyState';

export default function CategoriesScreen() {
  const router = useRouter();
  const { categories, loading, error, refresh } = useCategories();

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Collections" showBack={true} showCart={true} />
      
      {loading ? (
        <LoadingState message="Curating collections..." />
      ) : error ? (
        <ErrorState onRetry={refresh} />
      ) : categories.length === 0 ? (
        <EmptyState title="No Collections Found" message="Please check back later." />
      ) : (
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperClassName="justify-between"
          contentContainerClassName="pb-8 px-6"
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View className="w-full mt-6 mb-6">
              <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-gallerySecondary mb-1 font-bold">
                NESTA GALLERY
              </Text>
              <Text className="text-[32px] leading-[38px] font-serif text-galleryPrimary mb-3 font-bold">
                Primary Catalogues
              </Text>
              <Text className="text-[14px] leading-[22px] text-galleryTextSecondary font-sans">
                Browse our premium hand-crafted collections organized by design style and application.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <CategoryCard
              category={item}
              onPress={() => router.push(`/categories/${item.id}`)}
            />
          )}
        />
      )}
    </ScreenContainer>
  );
}
