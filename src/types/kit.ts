export interface KitProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  badge?: string;
  ageGroup: string;
  buyUrl: string;
  images: string[];
  specs: string[];
}
