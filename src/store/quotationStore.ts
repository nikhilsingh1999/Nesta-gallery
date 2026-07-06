import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { QuotationItem } from '../types/quotation';

interface QuotationState {
  items: QuotationItem[];
  addItem: (item: Omit<QuotationItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (productId: string, propertiesJson?: string) => void;
  updateQuantity: (productId: string, change: number, propertiesJson?: string) => void;
  updateNote: (productId: string, note: string, propertiesJson?: string) => void;
  clearQuotation: () => void;
  getTotalItems: () => number;
}

// Helper to serialize properties for matching identical items
const getPropertiesKey = (props?: any[]) => {
  if (!props || props.length === 0) return '';
  return JSON.stringify([...props].sort((a, b) => a.key.localeCompare(b.key)));
};

export const useQuotationStore = create<QuotationState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem) => {
        const items = get().items;
        const newPropsKey = getPropertiesKey(newItem.properties);
        const qty = newItem.quantity ?? 1;

        // Check if item already exists with exact same properties
        const existingItemIndex = items.findIndex(
          (item) => 
            item.productId === newItem.productId && 
            getPropertiesKey(item.properties) === newPropsKey
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += qty;
          
          // Append note if there is a new note
          if (newItem.note) {
            const currentNote = updatedItems[existingItemIndex].note;
            updatedItems[existingItemIndex].note = currentNote 
              ? `${currentNote}; ${newItem.note}` 
              : newItem.note;
          }
          
          set({ items: updatedItems });
        } else {
          set({ 
            items: [
              ...items, 
              { 
                ...newItem, 
                quantity: qty,
                note: newItem.note ?? ''
              }
            ] 
          });
        }
      },
      
      removeItem: (productId, propertiesJson) => {
        set({
          items: get().items.filter(
            (item) => 
              !(item.productId === productId && getPropertiesKey(item.properties) === (propertiesJson ?? ''))
          ),
        });
      },
      
      updateQuantity: (productId, change, propertiesJson) => {
        const updatedItems = get().items.map((item) => {
          if (item.productId === productId && getPropertiesKey(item.properties) === (propertiesJson ?? '')) {
            const newQty = item.quantity + change;
            return { ...item, quantity: newQty };
          }
          return item;
        }).filter((item) => item.quantity > 0); // Remove if quantity goes to 0 or less
        
        set({ items: updatedItems });
      },
      
      updateNote: (productId, note, propertiesJson) => {
        set({
          items: get().items.map((item) => {
            if (item.productId === productId && getPropertiesKey(item.properties) === (propertiesJson ?? '')) {
              return { ...item, note };
            }
            return item;
          }),
        });
      },
      
      clearQuotation: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'nesta-quotation-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
export { getPropertiesKey };
