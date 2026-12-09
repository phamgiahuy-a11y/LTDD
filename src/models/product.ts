export interface Category {
  id: string;
  name: string;
  icon: string; // emoji hiển thị cho danh mục
}

export interface ProductVariant {
  id: string;
  label: string; // ví dụ: "Đỏ", "XL"
  priceDelta: number; // chênh lệch so với giá gốc
  stock: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1..5
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  shop: string;
  category: string; // Category.id
  images: string[];
  price: number; // giá gốc trước giảm
  discountPercent: number; // 0..100
  sold: number;
  rating: number; // 0..5
  description: string;
  flashSale?: boolean;
  colors: ProductVariant[];
  sizes: ProductVariant[];
  reviews: Review[];
}
