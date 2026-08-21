export type ProductLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Product {
  /** Unique slug, used in URLs — keep lowercase, hyphenated */
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  currency?: string; // defaults to INR
  level: ProductLevel;
  image: string; // path under /public or full URL
  tags?: string[];
  featured?: boolean;
}
