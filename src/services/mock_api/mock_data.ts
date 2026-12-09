import type { Category, Product } from '@/models/product';
import type { Voucher } from '@/models/cart';
import type { Address } from '@/models/order';

export const CATEGORIES: Category[] = [
  { id: 'fashion', name: 'Thời trang', icon: '👕' },
  { id: 'electronics', name: 'Điện tử', icon: '📱' },
  { id: 'beauty', name: 'Làm đẹp', icon: '💄' },
  { id: 'home', name: 'Nhà cửa', icon: '🏠' },
];

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export const BANNERS: Banner[] = [
  {
    id: 'b1',
    title: 'Siêu sale 12.12',
    subtitle: 'Giảm đến 50% toàn sàn',
    image:
      'https://images.pexels.com/photos/160633/gifts-christmas-gift-birthday-christmas-gifts-160633.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'b2',
    title: 'Freeship Xtra',
    subtitle: 'Miễn phí giao hàng toàn quốc',
    image:
      'https://images.pexels.com/photos/4464401/pexels-photo-4464401.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'b3',
    title: 'Hàng hiệu giá tốt',
    subtitle: 'Deal hot mỗi ngày',
    image:
      'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const color = (id: string, label: string, priceDelta = 0, stock = 50) => ({
  id,
  label,
  priceDelta,
  stock,
});
const size = (id: string, label: string, priceDelta = 0, stock = 40) => ({
  id,
  label,
  priceDelta,
  stock,
});

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Áo Thun Nam Cotton Co Dáng Rộng Tay Lỡ',
    shop: 'Thời Trang VFox Shop',
    category: 'fashion',
    images: [
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/1192877/pexels-photo-1192877.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 199000,
    discountPercent: 40,
    sold: 2834,
    rating: 4.8,
    description:
      'Áo thun nam cotton 100% thoáng mát, co giãn tốt, đường may chắc chắn. Phù hợp đi chơi, thể thao, mặc nhà.',
    flashSale: true,
    colors: [color('c-red', 'Đỏ'), color('c-black', 'Đen'), color('c-white', 'Trắng')],
    sizes: [size('s-m', 'M'), size('s-l', 'L', 10000), size('s-xl', 'XL', 20000)],
    reviews: [
      { id: 'r1', author: 'Nguyễn V.', rating: 5, comment: 'Vải mát, mặc đẹp, sẽ ủng hộ tiếp.', date: '2026-11-02' },
      { id: 'r2', author: 'Trần H.', rating: 4, comment: 'Giao hàng nhanh, size hơi rộng.', date: '2026-10-21' },
    ],
  },
  {
    id: 'p2',
    name: 'Quần Jeans Nữ Ống Rộng Trơn Basic',
    shop: 'Mita Style',
    category: 'fashion',
    images: [
      'https://images.pexels.com/photos/52518/jeans-pants-blue-shop-52518.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/4210864/pexels-photo-4210864.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 359000,
    discountPercent: 25,
    sold: 1204,
    rating: 4.6,
    description: 'Quần jeans ống rộng trẻ trung, chất jean mềm, không nhăn, dễ phối đồ.',
    flashSale: true,
    colors: [color('c-blue', 'Xanh dương'), color('c-black', 'Đen')],
    sizes: [size('s-28', '28'), size('s-29', '29'), size('s-30', '30'), size('s-31', '31', 15000)],
    reviews: [
      { id: 'r3', author: 'Lan P.', rating: 5, comment: 'Mẫu đẹp, lên dáng chuẩn.', date: '2026-11-15' },
    ],
  },
  {
    id: 'p3',
    name: 'Giày Thể Thao Nam Nữ Sneaker Trơn',
    shop: 'Sneaker House VN',
    category: 'fashion',
    images: [
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/786003/pexels-photo-786003.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 549000,
    discountPercent: 35,
    sold: 892,
    rating: 4.7,
    description: 'Sneaker kiểu dáng tối giản, đê êm, đi cả ngày không mỏi chân.',
    colors: [color('c-white', 'Trắng'), color('c-black', 'Đen', 20000)],
    sizes: [size('s-39', '39'), size('s-40', '40'), size('s-41', '41'), size('s-42', '42')],
    reviews: [
      { id: 'r4', author: 'Minh T.', rating: 5, comment: 'Giày nhẹ, rộng, đáng tiền.', date: '2026-11-10' },
    ],
  },
  {
    id: 'p4',
    name: 'Nón Lưỡi Trai Unisex Thêu Hình',
    shop: 'Mita Style',
    category: 'fashion',
    images: [
      'https://images.pexels.com/photos/1126284/pexels-photo-1126284.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 89000,
    discountPercent: 20,
    sold: 4210,
    rating: 4.5,
    description: 'Nón lưỡi trai chất vải dày dặn, nón chỉnh tắp, unisex cho cả nam và nữ.',
    colors: [color('c-black', 'Đen'), color('c-beige', 'Be')],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p5',
    name: 'Tai Nghe Bluetooth TWS Pin 30h',
    shop: 'TechZone Store',
    category: 'electronics',
    images: [
      'https://images.pexels.com/photos/3945657/pexels-photo-3945657.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 799000,
    discountPercent: 50,
    sold: 15623,
    rating: 4.9,
    description:
      'Tai nghe không dây TWS, chống ồn chủ động, pin 30 giờ kèm hộp sạc, kết nối ổn định.',
    flashSale: true,
    colors: [color('c-white', 'Trắng'), color('c-black', 'Đen', 50000, 20)],
    sizes: [],
    reviews: [
      { id: 'r5', author: 'Hoàng N.', rating: 5, comment: 'Âm thanh tốt trong tầm giá này.', date: '2026-11-28' },
      { id: 'r6', author: 'Tuấn A.', rating: 4, comment: 'Bản nối hơi nhạy, nói chung ổn.', date: '2026-11-05' },
    ],
  },
  {
    id: 'p6',
    name: 'Sạc Nhanh 20W Kèm Cáp Type-C',
    shop: 'TechZone Store',
    category: 'electronics',
    images: [
      'https://images.pexels.com/photos/4526407/pexels-photo-4526407.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 249000,
    discountPercent: 30,
    sold: 6789,
    rating: 4.7,
    description: 'Sạc nhanh công suất 20W, bảo vệ quá áp, kèm cáp Type-C bền bền.',
    colors: [],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p7',
    name: 'Pin Sạc Dự Phòng 20000mAh',
    shop: 'Gadget LAB',
    category: 'electronics',
    images: [
      'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 699000,
    discountPercent: 22,
    sold: 2044,
    rating: 4.6,
    description: 'Pin dự phòng dung lượng thật 20000mAh, 2 cổng USB-A, 1 cổng Type-C.',
    flashSale: true,
    colors: [color('c-black', 'Đen')],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p8',
    name: 'Loa Bluetooth Mini Chống Nước IPX7',
    shop: 'Gadget LAB',
    category: 'electronics',
    images: [
      'https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 459000,
    discountPercent: 15,
    sold: 890,
    rating: 4.4,
    description: 'Loa mini gọn gàng, âm bass khỏe, chống nước IPX7 mang đi du lịch thoải mái.',
    colors: [color('c-blue', 'Xanh'), color('c-red', 'Đỏ')],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p9',
    name: 'Son Kem Lì Lâu Trôi Không Khô Môi',
    shop: 'Beauty House',
    category: 'beauty',
    images: [
      'https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 159000,
    discountPercent: 45,
    sold: 9877,
    rating: 4.8,
    description: 'Son kem lì lên màu chuẩn, không khô môi, giữ màu 8 tiếng.',
    flashSale: true,
    colors: [
      color('c-red', 'Đỏ Hồng'),
      color('c-nude', 'Nude Cam', 10000),
      color('c-mauve', 'Mauve', 10000),
    ],
    sizes: [],
    reviews: [
      { id: 'r7', author: 'Chi L.', rating: 5, comment: 'Màu đẹp, giữ màu tốt.', date: '2026-11-30' },
    ],
  },
  {
    id: 'p10',
    name: 'Kem Chống Nắng SPF50+ PA++++',
    shop: 'Beauty House',
    category: 'beauty',
    images: [
      'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 289000,
    discountPercent: 18,
    sold: 3120,
    rating: 4.7,
    description: 'Chống nắng phổ rộng SPF50+, không nhờn rít, phù hợp da dầu mụn.',
    colors: [],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p11',
    name: 'Nước Hoa Unisex Hương Hạ Vàng',
    shop: 'Perfume Corner',
    category: 'beauty',
    images: [
      'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 899000,
    discountPercent: 28,
    sold: 560,
    rating: 4.6,
    description: 'Nước hoa unisex lưu hương 6-8 tiếng, hương thơm dịu nhẹ phù hợp hằng ngày.',
    colors: [],
    sizes: [size('s-30', '30ml'), size('s-50', '50ml', 200000), size('s-100', '100ml', 450000, 10)],
    reviews: [],
  },
  {
    id: 'p12',
    name: 'Bộ Chăn Ga Gối Cotton 4 Món',
    shop: 'Home Comfort',
    category: 'home',
    images: [
      'https://images.pexels.com/photos/6316066/pexels-photo-6316066.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 1299000,
    discountPercent: 30,
    sold: 432,
    rating: 4.8,
    description: 'Chăn ga gối cotton 100%, mềm mịn, hút ẩm tốt, nhiều màu sắc.',
    colors: [color('c-grey', 'Xám'), color('c-green', 'Xanh Lá'), color('c-pink', 'Hồng')],
    sizes: [size('s-160', 'Giường 1m6'), size('s-180', 'Giường 1m8', 200000)],
    reviews: [],
  },
  {
    id: 'p13',
    name: 'Nồi Cơm Điện Lòng Chống Dính 1.8L',
    shop: 'Home Comfort',
    category: 'home',
    images: [
      'https://images.pexels.com/photos/4224931/pexels-photo-4224931.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 899000,
    discountPercent: 26,
    sold: 1290,
    rating: 4.5,
    description: 'Nồi cơm điện dung tích lớn 1.8L, lòng chống dính, giữ ấm 24 tiếng.',
    flashSale: true,
    colors: [],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p14',
    name: 'Đèn LED Trang Trí Phòng Ngủ',
    shop: 'Nice Home Deco',
    category: 'home',
    images: [
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 329000,
    discountPercent: 12,
    sold: 780,
    rating: 4.3,
    description: 'Đèn LED trang trí ánh ấm, tiết kiệm điện, phù hợp phòng ngủ và bàn làm việc.',
    colors: [],
    sizes: [],
    reviews: [],
  },
  {
    id: 'p15',
    name: 'Bộ 4 Hộp Đựng Thực Phẩm Kín Kít',
    shop: 'Nice Home Deco',
    category: 'home',
    images: [
      'https://images.pexels.com/photos/1082332/pexels-photo-1082332.jpeg?auto=compress&cs=tinysrgb&w=600',
    ],
    price: 159000,
    discountPercent: 33,
    sold: 2590,
    rating: 4.6,
    description: 'Hộp nhựa an toàn, nắp kín khít, xếp gọn trong tủ lạnh.',
    colors: [],
    sizes: [],
    reviews: [],
  },
];

export const VOUCHERS: Voucher[] = [
  {
    id: 'v1',
    code: 'SALE10',
    description: 'Giảm 10% tối đa 50.000đ',
    discountType: 'percent',
    discountValue: 10,
    maxDiscount: 50000,
    minSubtotal: 100000,
  },
  {
    id: 'v2',
    code: 'FREESHIP',
    description: 'Giảm 25.000đ phí ship',
    discountType: 'fixed',
    discountValue: 25000,
    minSubtotal: 0,
  },
  {
    id: 'v3',
    code: 'GIAM50K',
    description: 'Giảm 50.000đ cho đơn từ 500k',
    discountType: 'fixed',
    discountValue: 50000,
    minSubtotal: 500000,
  },
];

export const DEFAULT_ADDRESS: Address = {
  name: 'Nguyễn Văn A',
  phone: '0901234567',
  detail: '123 Đường Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
};
