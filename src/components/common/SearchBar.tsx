import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search products, collections...',
  onClear,
}) => {
  return (
    <View className="flex-row items-center border-b border-galleryBorder h-[48px] mx-6 mb-4 px-1">
      <Ionicons name="search-outline" size={18} className="text-galleryTextSecondary mr-2" />
      <TextInput
        className="flex-1 h-full text-[14px] leading-[20px] text-galleryText font-sans py-0"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#6F6A63"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => {
            onChangeText('');
            if (onClear) onClear();
          }}
          className="p-1"
        >
          <Ionicons name="close-circle" size={16} className="text-galleryTextSecondary" />
        </TouchableOpacity>
      )}
    </View>
  );
};
