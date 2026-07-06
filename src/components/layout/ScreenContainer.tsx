import React from 'react';
import { View, ScrollView, ViewStyle, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  keyboardAvoiding?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scrollable = false,
  style,
  contentContainerStyle,
  keyboardAvoiding = true,
}) => {
  const renderContent = () => {
    if (scrollable) {
      return (
        <ScrollView
          className="flex-1"
          style={style}
          contentContainerStyle={contentContainerStyle}
          contentContainerClassName="flex-grow"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      );
    }
    return <View className="flex-1" style={style}>{children}</View>;
  };

  return (
    <SafeAreaView className="flex-1 bg-galleryBg">
      <StatusBar barStyle="dark-content" backgroundColor="#FAF9F7" />
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          className="flex-1"
        >
          {renderContent()}
        </KeyboardAvoidingView>
      ) : (
        renderContent()
      )}
    </SafeAreaView>
  );
};
