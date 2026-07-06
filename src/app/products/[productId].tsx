import React, { useState, useEffect } from 'react';
import { Text, View, ScrollView, TouchableOpacity, TextInput, Dimensions, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { productService } from '../../firebase/productService';
import { Product, ProductProperty } from '../../types/product';
import { useQuotationStore } from '../../store/quotationStore';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { AppHeader } from '../../components/common/AppHeader';
import { LoadingState } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { formatCurrency } from '../../utils/formatters';

const { width } = Dimensions.get('window');

export default function ProductDetailsScreen() {
  const router = useRouter();
  const { productId } = useLocalSearchParams<{ productId: string }>();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  // User selection states
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [selectedProperties, setSelectedProperties] = useState<ProductProperty[]>([]);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const addItem = useQuotationStore((state) => state.addItem);

  const fetchProductDetails = async () => {
    if (!productId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await productService.getProductById(productId);
      setProduct(data);
      
      // Initialize default properties selection
      if (data && data.properties) {
        const defaults = data.properties.map((prop) => {
          const options = prop.value.split(',').map((v) => v.trim());
          return {
            key: prop.key,
            value: defaultsValue(prop.value, options),
          };
        });
        setSelectedProperties(defaults);
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const defaultsValue = (rawVal: string, options: string[]) => {
    return options[0] || rawVal;
  };

  useEffect(() => {
    fetchProductDetails();
  }, [productId]);

  const handlePropertySelect = (key: string, val: string) => {
    setSelectedProperties((prev) =>
      prev.map((prop) => (prop.key === key ? { ...prop, value: val } : prop))
    );
  };

  const handleAddToQuotation = () => {
    if (!product) return;

    addItem({
      productId: product.id,
      name: product.name,
      image: product.mainImageUrl,
      categoryId: product.categoryId,
      subcategoryId: product.subcategoryId,
      quantity,
      note: note.trim(),
      properties: selectedProperties,
      price: product.price,
      code: product.code,
    });

    // Show success feedback
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  if (loading) {
    return (
      <ScreenContainer scrollable={false}>
        <AppHeader showBack={true} />
        <LoadingState message="Revealing product details..." />
      </ScreenContainer>
    );
  }

  if (error || !product) {
    return (
      <ScreenContainer scrollable={false}>
        <AppHeader showBack={true} />
        <ErrorState message="Could not fetch product information." onRetry={fetchProductDetails} />
      </ScreenContainer>
    );
  }

  const allImages = [product.mainImageUrl, ...(product.galleryImages || [])].filter(Boolean);

  return (
    <ScreenContainer scrollable={true} keyboardAvoiding={true}>
      <AppHeader title={product.name} showBack={true} showCart={true} />

      {/* Success Toast */}
      {showSuccessToast && (
        <View className="absolute top-4 left-6 right-6 bg-[#323232] px-4 py-3 rounded-md flex-row items-center z-50 shadow-lg">
          <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
          <Text className="text-[12px] text-white ml-2 font-sans-medium">Added to quotation request checklist</Text>
        </View>
      )}

      {/* Image Slider / Gallery */}
      <View className="w-full h-[380px] bg-gallerySurfaceContainer relative">
        <FlatList
          data={allImages}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / width);
            setActiveImageIdx(index);
          }}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={{ width, height: '100%' }}
              contentFit="cover"
              cachePolicy="disk"
            />
          )}
        />
        
        {/* Pagination Dots */}
        {allImages.length > 1 && (
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center items-center">
            {allImages.map((_, idx) => (
              <View
                key={idx}
                className={`h-1.5 rounded-full mx-1 ${
                  activeImageIdx === idx ? 'bg-gallerySecondary w-4' : 'bg-[#171615]/20 w-1.5'
                }`}
              />
            ))}
          </View>
        )}
      </View>

      <View className="p-6 bg-galleryBg">
        {/* Code & Title */}
        <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-gallerySecondary mb-1.5 font-bold">
          {product.code}
        </Text>
        <Text className="text-[32px] leading-[38px] font-serif text-galleryPrimary mb-2 font-bold">
          {product.name}
        </Text>

        {/* Pricing / CTA message */}
        <View className="mb-2">
          {product.price !== undefined && product.price > 0 ? (
            <Text className="text-[20px] leading-[26px] font-serif text-galleryPrimary font-bold">
              {formatCurrency(product.price)}
              {product.unit ? <Text className="text-[14px] leading-[20px] text-galleryTextSecondary font-sans font-normal"> / {product.unit}</Text> : null}
            </Text>
          ) : (
            <Text className="text-[16px] leading-[24px] font-sans-medium text-gallerySecondary">Quotations upon request</Text>
          )}
        </View>

        <View className="h-[1px] bg-galleryBorder my-5" />

        {/* Product Description */}
        <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-galleryPrimary mb-2.5 font-bold">
          Description
        </Text>
        <Text className="text-[16px] leading-[24px] text-galleryTextSecondary font-sans">{product.description}</Text>

        {/* Custom Attribute Options Selector */}
        {product.properties && product.properties.length > 0 && (
          <View className="mt-2">
            <View className="h-[1px] bg-galleryBorder my-5" />
            <Text className="text-[11px] leading-[14px] font-sans-bold tracking-[1.2px] uppercase text-galleryPrimary mb-2.5 font-bold">
              Customizations
            </Text>
            
            {product.properties.map((prop, idx) => {
              const options = prop.value.split(',').map((v) => v.trim());
              const isSelectable = options.length > 1;
              const selectedValue = selectedProperties.find((p) => p.key === prop.key)?.value || options[0];

              return (
                <View key={idx} className="mb-4">
                  <Text className="text-[12px] leading-[16px] font-sans-bold text-galleryPrimary mb-1.5 font-bold">{prop.key}:</Text>
                  {isSelectable ? (
                    <View className="flex-row flex-wrap mt-1">
                      {options.map((opt, oIdx) => {
                        const isSelected = selectedValue === opt;
                        return (
                          <TouchableOpacity
                            key={oIdx}
                            onPress={() => handlePropertySelect(prop.key, opt)}
                            className={`border rounded-sm px-3 py-1.5 mr-2 mb-2 ${
                              isSelected ? 'border-gallerySecondary bg-gallerySurfaceContainerLow' : 'border-galleryBorder bg-gallerySurface'
                            }`}
                          >
                            <Text
                              className={`text-[12px] ${
                                isSelected ? 'font-sans-medium text-gallerySecondary' : 'font-sans text-galleryTextSecondary'
                              }`}
                            >
                              {opt}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ) : (
                    <Text className="text-[14px] leading-[20px] text-galleryTextSecondary font-sans">{prop.value}</Text>
                  )}
                </View>
              );
            })}
          </View>
        )}

        <View className="h-[1px] bg-galleryBorder my-5" />

        {/* Quantity Selection */}
        <View className="flex-row items-center justify-between mb-5">
          <Text className="text-[16px] leading-[24px] font-sans-medium text-galleryPrimary">Quantity</Text>
          <View className="flex-row items-center border border-galleryBorder rounded-sm h-[38px]">
            <TouchableOpacity
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-[38px] h-full justify-center items-center bg-gallerySurfaceContainerLow"
            >
              <Ionicons name="remove" size={18} className="text-galleryPrimary" />
            </TouchableOpacity>
            <Text className="text-[16px] leading-[24px] font-sans-bold px-4 text-galleryPrimary">{quantity}</Text>
            <TouchableOpacity
              onPress={() => setQuantity((q) => q + 1)}
              className="w-[38px] h-full justify-center items-center bg-gallerySurfaceContainerLow"
            >
              <Ionicons name="add" size={18} className="text-galleryPrimary" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Note / Special Instructions */}
        <View className="mb-6">
          <Text className="text-[16px] leading-[24px] font-sans-medium text-galleryPrimary mb-2">Special Instructions / Notes</Text>
          <TextInput
            className="border border-galleryBorder rounded-md bg-gallerySurface p-3 text-[12px] text-galleryText min-h-[80px]"
            value={note}
            onChangeText={setNote}
            placeholder="E.g. required dimensions, finish modifications, fabric choices, delivery timeline..."
            placeholderTextColor="#6F6A63"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        {/* CTAs */}
        <View className="mb-12">
          <PrimaryButton
            onPress={handleAddToQuotation}
            title={showSuccessToast ? "✓ Added to Checklist" : "Add to Quotation Request"}
            variant="solid"
            className="mb-3"
          />
          
          <PrimaryButton
            onPress={() => router.push('/quotation')}
            title="View Quotation Checklist"
            variant="outline"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
