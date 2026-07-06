import React, { useState } from 'react';
import { Text, View, FlatList, Modal, ScrollView, Share, Clipboard, Linking, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuotationStore } from '../../store/quotationStore';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { AppHeader } from '../../components/common/AppHeader';
import { QuotationItemCard } from '../../components/cards/QuotationItemCard';
import { EmptyState } from '../../components/common/EmptyState';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { formatCurrency } from '../../utils/formatters';

export default function QuotationScreen() {
  const router = useRouter();
  const { items, clearQuotation, getTotalItems } = useQuotationStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const totalQty = getTotalItems();

  // Calculate estimated total price if prices are available
  const hasPrices = items.some((item) => item.price !== undefined && item.price > 0);
  const totalPrice = items.reduce((total, item) => {
    return total + (item.price || 0) * item.quantity;
  }, 0);

  // Generate a formatted summary text block
  const generateSummaryText = () => {
    let summary = `*NESTA GALLERY — QUOTATION REQUEST*\n`;
    summary += `------------------------------------------\n`;
    summary += `Date: ${new Date().toLocaleDateString('en-IN')}\n\n`;
    
    items.forEach((item, idx) => {
      summary += `${idx + 1}. ${item.name} (Code: ${item.code ?? 'NST'})\n`;
      summary += `   Quantity: ${item.quantity}\n`;
      
      if (item.properties && item.properties.length > 0) {
        const props = item.properties.map((p) => `${p.key}: ${p.value}`).join(', ');
        summary += `   Customization: ${props}\n`;
      }
      
      if (item.price) {
        summary += `   Est. Price: ${formatCurrency(item.price * item.quantity)}\n`;
      }
      
      if (item.note) {
        summary += `   Note: "${item.note}"\n`;
      }
      summary += `\n`;
    });

    if (hasPrices) {
      summary += `------------------------------------------\n`;
      summary += `ESTIMATED TOTAL: ${formatCurrency(totalPrice)}\n`;
    }
    
    summary += `\nThank you for choosing Nesta Gallery. We will review your request and get back with formal pricing.`;
    return summary;
  };

  const handleCopyToClipboard = () => {
    const text = generateSummaryText();
    Clipboard.setString(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(generateSummaryText());
    const url = `whatsapp://send?text=${text}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          return Linking.openURL(`https://api.whatsapp.com/send?text=${text}`);
        }
      })
      .catch((err) => console.error('An error occurred opening WhatsApp', err));
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent('Nesta Gallery - Custom Quotation Request');
    const body = encodeURIComponent(generateSummaryText());
    const mailtoUrl = `mailto:?subject=${subject}&body=${body}`;
    Linking.openURL(mailtoUrl).catch((err) => console.error('An error occurred opening Email', err));
  };

  const handleNativeShare = async () => {
    try {
      await Share.share({
        message: generateSummaryText(),
        title: 'Nesta Gallery Quotation Request',
      });
    } catch (error) {
      console.error('Error sharing quote', error);
    }
  };

  const handleClearAll = () => {
    clearQuotation();
  };

  return (
    <ScreenContainer scrollable={false}>
      <AppHeader title="Quotation Checklist" showBack={true} showCart={false} />

      {items.length === 0 ? (
        <View className="flex-1 justify-center items-center p-6 bg-galleryBg">
          <EmptyState
            title="Your Checklist is Empty"
            message="You haven't selected any luxury showroom products for a quote yet."
          />
          <PrimaryButton
            onPress={() => router.push('/categories')}
            title="Browse Catalogues"
            variant="solid"
            className="mt-2 w-[200px]"
          />
        </View>
      ) : (
        <View className="flex-1">
          <FlatList
            data={items}
            keyExtractor={(item, idx) => `${item.productId}-${idx}`}
            contentContainerClassName="px-6 pb-8"
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View className="flex-row justify-between items-center mt-5 mb-4">
                <Text className="text-[14px] leading-[20px] text-galleryTextSecondary font-sans flex-1">
                  You have selected <Text className="font-sans-bold text-galleryPrimary font-bold">{totalQty}</Text> item{totalQty > 1 ? 's' : ''} for customization.
                </Text>
                <TouchableOpacity onPress={handleClearAll} className="py-1 px-2" hitSlop={8}>
                  <Text className="text-[12px] leading-[16px] text-galleryError font-sans-medium font-medium">Clear All</Text>
                </TouchableOpacity>
              </View>
            }
            renderItem={({ item }) => <QuotationItemCard item={item} />}
          />

          {/* Persistent Footer */}
          <View className="bg-gallerySurface p-6 border-t border-galleryBorder shadow-md">
            {hasPrices && (
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-[16px] leading-[24px] font-sans-bold text-galleryPrimary font-bold">Estimated Total:</Text>
                <Text className="text-[20px] leading-[26px] font-serif text-gallerySecondary font-bold">{formatCurrency(totalPrice)}</Text>
              </View>
            )}
            <Text className="text-[11px] leading-[16px] text-galleryTextSecondary text-center mb-4 font-sans">
              Prices are estimated. Formal catalog quote will follow.
            </Text>
            <PrimaryButton
              onPress={() => setModalVisible(true)}
              title="Request Catalogue Quote"
              variant="gold"
              className="w-full"
            />
          </View>
        </View>
      )}

      {/* Summary Modal Sheet */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 bg-[#171615]/50 justify-end">
          <View className="bg-galleryBg rounded-t-lg h-[80%] pb-8">
            <View className="flex-row justify-between items-center p-5 border-b border-galleryBorder">
              <Text className="text-[20px] leading-[26px] font-serif text-galleryPrimary font-bold">Quotation Summary</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)} hitSlop={12}>
                <Ionicons name="close" size={24} className="text-galleryPrimary" />
              </TouchableOpacity>
            </View>

            <ScrollView className="p-5" showsVerticalScrollIndicator={false}>
              <Text className="text-[14px] leading-[20px] text-galleryTextSecondary mb-4 font-sans">
                Here is the summary of your selected showroom products. Share this list directly with our design consultants.
              </Text>
              
              <View className="bg-gallerySurface border border-galleryBorder rounded-md p-4 mb-8">
                <Text 
                  style={{ fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' }} 
                  className="text-[12px] leading-[18px] text-galleryPrimary"
                >
                  {generateSummaryText()}
                </Text>
              </View>
            </ScrollView>

            <View className="px-5">
              <View className="flex-row mb-3">
                <TouchableOpacity 
                  onPress={handleWhatsAppShare} 
                  className="flex-1 h-[44px] rounded-full flex-row justify-center items-center bg-[#25D366] mr-3"
                >
                  <Ionicons name="logo-whatsapp" size={18} color="#FFFFFF" />
                  <Text className="text-[13px] leading-[14px] font-sans-medium tracking-[0.5px] uppercase text-white font-medium ml-2">WhatsApp</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  onPress={handleEmailShare} 
                  className="flex-1 h-[44px] rounded-full flex-row justify-center items-center bg-[#1E1E1E]"
                >
                  <Ionicons name="mail" size={18} color="#FFFFFF" />
                  <Text className="text-[13px] leading-[14px] font-sans-medium tracking-[0.5px] uppercase text-white font-medium ml-2">Email</Text>
                </TouchableOpacity>
              </View>

              <View className="flex-row">
                <TouchableOpacity 
                  onPress={handleCopyToClipboard} 
                  className="flex-1 h-[44px] rounded-full flex-row justify-center items-center bg-transparent border border-galleryBorderDark mr-3"
                >
                  <Ionicons name={copied ? "checkmark" : "copy"} size={18} className="text-galleryPrimary" />
                  <Text className="text-[13px] leading-[14px] font-sans-medium tracking-[0.5px] uppercase text-galleryPrimary font-medium ml-2">
                    {copied ? 'Copied' : 'Copy Text'}
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  onPress={handleNativeShare} 
                  className="flex-1 h-[44px] rounded-full flex-row justify-center items-center bg-transparent border border-galleryBorderDark"
                >
                  <Ionicons name="share-social" size={18} className="text-galleryPrimary" />
                  <Text className="text-[13px] leading-[14px] font-sans-medium tracking-[0.5px] uppercase text-galleryPrimary font-medium ml-2">Share Other</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
