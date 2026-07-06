import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Failed to load assets. Please try again.',
  onRetry,
}) => {
  return (
    <View className="flex-1 justify-center items-center bg-galleryBg p-8">
      <Text className="text-[20px] leading-[26px] font-serif text-galleryPrimary mb-2 text-center font-bold">
        Something went wrong
      </Text>
      <Text className="text-[14px] leading-[20px] text-galleryTextSecondary text-center mb-6 font-sans">
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity className="border border-galleryPrimary px-6 py-3 rounded-sm" onPress={onRetry}>
          <Text className="text-[13px] leading-[14px] font-sans-medium tracking-[0.5px] uppercase text-galleryPrimary font-medium">
            Retry
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
