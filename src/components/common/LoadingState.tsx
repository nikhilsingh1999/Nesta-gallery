import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Curating collection...' }) => {
  return (
    <View className="flex-1 justify-center items-center bg-galleryBg p-8">
      <ActivityIndicator size="large" color="#775A19" />
      <Text className="mt-4 text-[14px] leading-[20px] text-galleryTextSecondary font-sans">{message}</Text>
    </View>
  );
};
