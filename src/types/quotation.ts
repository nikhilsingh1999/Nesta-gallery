import { ProductProperty } from './product';

export interface QuotationItem {
  productId: string;
  name: string;
  image: string;
  categoryId: string;
  subcategoryId: string;
  quantity: number;
  note?: string;
  properties?: ProductProperty[];
  price?: number;
  code?: string;
}
