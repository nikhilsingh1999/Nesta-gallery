import React from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Subcategory } from '../../types/subcategory';

interface SubcategoryCardProps {
  subcategory: Subcategory;
  onPress: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2; // 48 is padding-horizontal (24 * 2)

export const SubcategoryCard: React.FC<SubcategoryCardProps> = ({ subcategory, onPress }) => {
  return (
    <TouchableOpacity
      style={{ width: cardWidth }}
      className="bg-gallerySurface rounded-md overflow-hidden mb-4 shadow-sm"
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View className="w-full h-[140px] bg-gallerySurfaceContainer">
        <Image
          source={{ uri: subcategory.imageUrl }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={300}
          cachePolicy="disk"
        />
      </View>
      <View className="p-3 bg-gallerySurface">
        <Text className="text-[16px] leading-[24px] font-serif text-galleryPrimary font-medium mb-1" numberOfLines={1}>
          {subcategory.name}
        </Text>
        <Text className="text-[10px] leading-[14px] font-sans-medium text-gallerySecondary uppercase tracking-[0.5px]">
          Discover —
        </Text>
      </View>
    </TouchableOpacity>
  );
};
