export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
  imageUrl: string;
  sortOrder?: number;
  status: 'active' | 'inactive';
  createdAt?: any;
  updatedAt?: any;
}
