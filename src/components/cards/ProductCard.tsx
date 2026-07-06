import React from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../../types/product';
import { useQuotationStore } from '../../store/quotationStore';
import { formatCurrency } from '../../utils/formatters';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onQuickAdd?: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2; // 48 is horizontal padding (24 * 2)

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, onQuickAdd }) => {
  const addItem = useQuotationStore((state) => state.addItem);
  const items = useQuotationStore((state) => state.items);
  
  // Check if this product is already in the quotation list
  const isAlreadyInQuote = items.some((item) => item.productId === product.id);

  const handleQuickAdd = (e: any) => {
    e.stopPropagation(); // Avoid triggering card press
    
    if (onQuickAdd) {
      onQuickAdd();
      return;
    }

    // Default quick add logic: Add 1 quantity
    addItem({
      productId: product.id,
      name: product.name,
      image: product.mainImageUrl,
      categoryId: product.categoryId,
      subcategoryId: product.subcategoryId,
      price: product.price,
      code: product.code,
    });
  };

  return (
    <TouchableOpacity
      style={{ width: cardWidth }}
      className="bg-gallerySurface rounded-md overflow-hidden mb-4 shadow-sm"
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View className="w-full h-[160px] bg-gallerySurfaceContainer relative">
        <Image
          source={{ uri: product.mainImageUrl }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={300}
          cachePolicy="disk"
        />
        <TouchableOpacity
          className={`absolute right-2 bottom-2 w-[28px] h-[28px] rounded-full justify-center items-center shadow-md ${
            isAlreadyInQuote ? 'bg-gallerySecondary' : 'bg-white'
          }`}
          onPress={handleQuickAdd}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isAlreadyInQuote ? "checkmark" : "add"}
            size={16}
            color={isAlreadyInQuote ? "#FFFFFF" : "#171615"}
          />
        </TouchableOpacity>
      </View>
      
      <View className="p-3 bg-gallerySurface">
        <Text className="text-[9px] tracking-[1.2px] uppercase font-sans-bold text-galleryTextSecondary mb-1">
          {product.code}
        </Text>
        <Text className="text-[16px] leading-[24px] font-serif text-galleryPrimary font-medium mb-1" numberOfLines={1}>
          {product.name}
        </Text>
        
        {product.price !== undefined && product.price > 0 ? (
          <Text className="text-[12px] leading-[16px] font-sans-bold text-galleryPrimary font-bold">
            {formatCurrency(product.price)}
            {product.unit ? <Text className="font-sans text-galleryTextSecondary font-normal"> / {product.unit}</Text> : null}
          </Text>
        ) : (
          <Text className="text-[12px] font-sans-medium text-gallerySecondary">Request Quote</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};
