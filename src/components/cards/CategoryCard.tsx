import React from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Category } from '../../types/category';

interface CategoryCardProps {
  category: Category;
  onPress: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2; // 48 is horizontal padding (24 * 2)

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress }) => {
  return (
    <TouchableOpacity
      style={{ width: cardWidth }}
      className="bg-gallerySurface rounded-md overflow-hidden mb-4 shadow-sm"
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View className="w-full h-[140px] bg-gallerySurfaceContainer">
        <Image
          source={{ uri: category.imageUrl }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={300}
          cachePolicy="disk"
        />
      </View>
      <View className="p-3 bg-gallerySurface">
        <Text className="text-[9px] tracking-[1.2px] uppercase font-sans-bold text-gallerySecondary mb-1 font-bold">
          Collection
        </Text>
        <Text className="text-[16px] leading-[24px] font-serif text-galleryPrimary font-bold mb-1" numberOfLines={1}>
          {category.name}
        </Text>
        <Text className="text-[10px] leading-[14px] font-sans-medium text-galleryTextSecondary uppercase tracking-[0.5px]">
          Explore —
        </Text>
      </View>
    </TouchableOpacity>
  );
};
