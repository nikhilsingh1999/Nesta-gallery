import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter, useNavigation } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuotationStore } from '../../store/quotationStore';

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  showCart?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBack = false,
  showCart = true,
}) => {
  const router = useRouter();
  const navigation = useNavigation();
  const totalItems = useQuotationStore((state) => state.getTotalItems());

  const handleBack = () => {
    if (navigation.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View className="h-[60px] bg-galleryBg border-b border-galleryBorder flex-row items-center justify-between px-6">
      <View className="w-[40px] items-start">
        {showBack && (
          <TouchableOpacity onPress={handleBack} className="p-1" hitSlop={12}>
            <Ionicons name="arrow-back-outline" size={20} className="text-galleryPrimary" />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity 
        className="flex-1 items-center justify-center px-2" 
        onPress={() => router.replace('/')}
        disabled={!showBack} // Disable if already on home
      >
        {title ? (
          <Text className="text-[20px] leading-[26px] text-galleryPrimary font-serif font-bold" numberOfLines={1}>
            {title}
          </Text>
        ) : (
          <View className="flex-row items-center justify-center">
          
            <Text className="font-serif text-[16px] tracking-[2px] text-galleryPrimary font-bold">NESTA GALLERY</Text>
          </View>
        )}
      </TouchableOpacity>

      <View className="w-[40px] items-end">
        {showCart && (
          <TouchableOpacity 
            onPress={() => router.push('/quotation')} 
            className="p-1 relative" 
            hitSlop={12}
          >
            <Ionicons name="document-text-outline" size={22} className="text-galleryPrimary" />
            {totalItems > 0 && (
              <View className="absolute -right-0.5 -top-0.5 bg-gallerySecondary w-[16px] h-[16px] rounded-full justify-center items-center">
                <Text className="text-white font-sans-bold text-[9px] font-bold">{totalItems}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
