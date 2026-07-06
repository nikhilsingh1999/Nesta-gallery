import React, { useState } from 'react';
import { Text, View, TouchableOpacity, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { QuotationItem } from '../../types/quotation';
import { useQuotationStore, getPropertiesKey } from '../../store/quotationStore';
import { formatCurrency } from '../../utils/formatters';

interface QuotationItemCardProps {
  item: QuotationItem;
}

export const QuotationItemCard: React.FC<QuotationItemCardProps> = ({ item }) => {
  const { updateQuantity, updateNote, removeItem } = useQuotationStore();
  const [noteText, setNoteText] = useState(item.note ?? '');

  const propertiesKey = getPropertiesKey(item.properties);

  const handleNoteBlur = () => {
    updateNote(item.productId, noteText, propertiesKey);
  };

  return (
    <View className="bg-gallerySurface p-4 rounded-md mb-4 border border-galleryBorder shadow-sm">
      <View className="flex-row">
        <Image
          source={{ uri: item.image }}
          style={{ width: 80, height: 80, borderRadius: 4 }}
          className="bg-gallerySurfaceContainer"
          contentFit="cover"
          transition={200}
          cachePolicy="disk"
        />
        
        <View className="flex-1 ml-4">
          <View className="flex-row justify-between items-center">
            <Text className="text-[16px] leading-[24px] text-galleryPrimary font-serif font-medium flex-1 mr-2" numberOfLines={1}>
              {item.name}
            </Text>
            <TouchableOpacity 
              onPress={() => removeItem(item.productId, propertiesKey)}
              hitSlop={8}
            >
              <Ionicons name="close" size={18} className="text-galleryTextSecondary" />
            </TouchableOpacity>
          </View>
          
          <Text className="text-[9px] tracking-[1.2px] uppercase font-sans-bold text-galleryTextSecondary mt-0.5 mb-1.5">
            {item.code ?? 'NST-CATALOGUE'}
          </Text>
          
          {item.properties && item.properties.length > 0 && (
            <View className="flex-row flex-wrap mt-0.5 mb-2.5">
              {item.properties.map((prop, idx) => (
                <Text key={idx} className="text-[11px] leading-[16px] font-sans text-galleryTextSecondary mr-3 mb-1">
                  {prop.key}: <Text className="font-sans-medium text-galleryPrimary">{prop.value}</Text>
                </Text>
              ))}
            </View>
          )}

          {item.price !== undefined && item.price > 0 && (
            <Text className="text-[12px] leading-[16px] font-sans-bold text-galleryPrimary font-bold mt-1.5 mb-2">
              {formatCurrency(item.price * item.quantity)}
              <Text className="font-sans text-galleryTextSecondary font-normal"> ({formatCurrency(item.price)} each)</Text>
            </Text>
          )}

          <View className="flex-row items-center mt-1">
            <Text className="text-[12px] leading-[16px] font-sans text-galleryTextSecondary mr-2">Quantity:</Text>
            <View className="flex-row items-center border border-galleryBorder rounded-sm h-[28px]">
              <TouchableOpacity 
                onPress={() => updateQuantity(item.productId, -1, propertiesKey)}
                className="w-[28px] h-full justify-center items-center bg-gallerySurfaceContainerLow"
                hitSlop={6}
              >
                <Ionicons name="remove" size={16} className="text-galleryPrimary" />
              </TouchableOpacity>
              
              <Text className="text-[12px] leading-[16px] font-sans-bold px-3 text-galleryPrimary text-center">{item.quantity}</Text>
              
              <TouchableOpacity 
                onPress={() => updateQuantity(item.productId, 1, propertiesKey)}
                className="w-[28px] h-full justify-center items-center bg-gallerySurfaceContainerLow"
                hitSlop={6}
              >
                <Ionicons name="add" size={16} className="text-galleryPrimary" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Note input field: bottom border only */}
      <View className="mt-3 border-t border-gallerySurfaceContainer pt-2">
        <TextInput
          className="h-[32px] text-[12px] font-sans text-galleryText px-1"
          value={noteText}
          onChangeText={setNoteText}
          onBlur={handleNoteBlur}
          placeholder="Add custom notes (e.g. material, dimensions, fabric colors...)"
          placeholderTextColor="#6F6A63"
          returnKeyType="done"
        />
      </View>
    </View>
  );
};
