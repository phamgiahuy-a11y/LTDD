import type { Category, Product } from '@/models/product';
import type { Voucher } from '@/models/cart';
import type { Address } from '@/models/order';
import { BANNERS, CATEGORIES, DEFAULT_ADDRESS, PRODUCTS, VOUCHERS, type Banner } from './mock_data';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const cache: {
  banners?: Banner[];
  categories?: Category[];
  products?: Product[];
  vouchers?: Voucher[];
  defaultAddress?: Address;
} = {};

const productIndex = new Map(PRODUCTS.map((p) => [p.id, p]));

// Tầng services giả lập REST API với cache nhẹ trong bộ nhớ để chuyển tab mượt mà trên mobile.
export const mockApi = {
  async getBanners(): Promise<Banner[]> {
    if (cache.banners) return cache.banners;
    await delay(100);
    cache.banners = BANNERS;
    return cache.banners;
  },

  async getCategories(): Promise<Category[]> {
    if (cache.categories) return cache.categories;
    await delay(100);
    cache.categories = CATEGORIES;
    return cache.categories;
  },

  async getProducts(): Promise<Product[]> {
    if (cache.products) return cache.products;
    await delay(150);
    cache.products = PRODUCTS;
    return cache.products;
  },

  async getProductById(id: string): Promise<Product | undefined> {
    if (cache.products) return productIndex.get(id);
    await delay(100);
    return productIndex.get(id);
  },

  async getVouchers(): Promise<Voucher[]> {
    if (cache.vouchers) return cache.vouchers;
    await delay(100);
    cache.vouchers = VOUCHERS;
    return cache.vouchers;
  },

  async getDefaultAddress(): Promise<Address> {
    if (cache.defaultAddress) return cache.defaultAddress;
    await delay(80);
    cache.defaultAddress = DEFAULT_ADDRESS;
    return cache.defaultAddress;
  },
};
