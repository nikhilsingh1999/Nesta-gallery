import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';

interface PrimaryButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'solid' | 'outline' | 'gold';
  style?: ViewStyle;
  textStyle?: TextStyle;
  className?: string;
  textClassName?: string;
  disabled?: boolean;
  loading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  onPress,
  title,
  variant = 'solid',
  style,
  textStyle,
  className = '',
  textClassName = '',
  disabled = false,
  loading = false,
}) => {
  const getButtonClass = () => {
    const base = "h-[48px] rounded-full justify-center items-center px-6 flex-row";
    const opacity = disabled || loading ? "opacity-60" : "opacity-100";
    
    let variantClass = "bg-galleryDarkButton";
    if (variant === 'outline') {
      variantClass = "bg-transparent border border-galleryBorderDark";
    } else if (variant === 'gold') {
      variantClass = "bg-gallerySecondary";
    }
    
    return `${base} ${variantClass} ${opacity} ${className}`;
  };

  const getTextClass = () => {
    const base = "text-[13px] leading-[14px] font-sans-medium tracking-[0.5px] uppercase font-medium";
    
    let variantTextClass = "text-white";
    if (variant === 'outline') {
      variantTextClass = "text-galleryPrimary";
    }
    
    return `${base} ${variantTextClass} ${textClassName}`;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={style}
      className={getButtonClass()}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'outline' ? "#171615" : "#FFFFFF"} />
      ) : (
        <Text style={textStyle} className={getTextClass()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
