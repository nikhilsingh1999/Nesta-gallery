import React from 'react';
import { View, Text } from 'react-native';

interface EmptyStateProps {
  title?: string;
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Items Found',
  message = 'The requested collection is currently unavailable or empty.',
}) => {
  return (
    <View className="flex-1 justify-center items-center bg-galleryBg p-8 min-h-[250px]">
      <Text className="text-[20px] leading-[26px] font-serif text-galleryPrimary mb-2 text-center font-bold">
        {title}
      </Text>
      <Text className="text-[14px] leading-[20px] text-galleryTextSecondary text-center font-sans">
        {message}
      </Text>
    </View>
  );
};
