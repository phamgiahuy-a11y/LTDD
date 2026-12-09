# Project memory

## Product intent & audience

- Shopee-style e-commerce demo app (Vietnamese locale), mobile-first and responsive on web.
- Phased MVP: mock data first, data layer designed to swap to a real REST API later without UI changes.
- Core flows: Home, search/filter, product detail, cart, checkout, order history, account.
- Staged approval workflow: propose → approve → implement per phase. Phase 1 (models/data/state) ✅; Phase 2 (Home + Search + navigation shell) ✅; Phase 3 (Detail, Cart, Checkout, Orders, Account) ✅ — full purchase flow complete.

## Brand personality & voice

- Marketplace style mirroring Shopee: promotional, dense, energetic commerce UI.
- UI copy in Vietnamese; currency as VND (helper in `src/lib/format.ts`).

## Visual design & UX direction

- Signature Shopee orange primary: `#EE4D2D`.
- One-hand mobile ergonomics; bottom tab navigation with 5 tabs (Trang chủ, Tìm kiếm, Giỏ hàng, Đơn hàng, Tài khoản) and cart item-count badge.
- Home: search bar → search page, auto-sliding promo banner carousel, 4-category grid, Flash Sale with live countdown (next 4-hour mark) + horizontal scroll, 2-column "Gợi ý hôm nay" grid.
- Search: keyword search, URL-synced category filter (state restored on back), price-range filter, sort Bán chạy / giá ↑ / giá ↓, "no results" state.
- Product Detail: image slider with prev/next controls, color/size selectors that update price + stock per variant, qty capped at stock, description, buyer reviews, "Thêm vào giỏ" (with confirmation) and "Mua ngay" (direct to Checkout).
- Cart: items grouped by shop, per-item + select-all toggles, qty stepper, remove, voucher demo with min-order warning, live totals + savings.
- Checkout: default address, COD or bank/e-wallet selection, order summary (items, discount, shipping — free ≥500k), success toast on "Đặt hàng".
- Orders: 4 filter tabs (Tất cả / Chờ xác nhận / Đang giao / Đã giao); each shows order code, items, payment method, total; reloaded from DB on open.
- Account: demo profile with shortcuts to Orders, Cart, Search.
- Reusable components: `ProductCard`, `QuantityStepper`, `VoucherBadge`, `StarRating`, `PriceText`, `HeaderBar` — keep composing small components, avoid monolithic files.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; Zustand state; `@/` path alias; lucide-react icons — see `.bolt/prompt` for global authoring rules.
- Architecture: `models/`, `services/mock_api/` (async mock API over `mock_data.ts`), `state/` (Zustand), `screens/`, `components/`, `lib/`.
- Models: `Product` (color/size variants with own price/stock, reviews), `CartItem` (variant, qty, checked), `Voucher` (percent/flat, min order), `Order` (status: Chờ xác nhận / Đang giao / Đã giao; payment COD or bank/e-wallet).
- Mock data: 15 products, 4 categories (Thời trang, Điện tử, Làm đẹp, Nhà cửa), promo banners, 3 vouchers, default address.
- Cart store: add/remove, qty stepper, per-item + select-all toggle, voucher application, auto totals.
- Orders persist to available Supabase DB on "Đặt hàng"; products from mock API. Checkout shows explicit error message on DB failure (no silent failure). First step each turn: inspect project structure.
- Phase 3 built incrementally with fixes for JSX structure issues along the way; each phase verified with build + typecheck.

## Open questions & assumptions

- No auth — single implicit user; vouchers/addresses demo-only.
- Orders depend on Supabase availability; offline behavior defined only as visible checkout error, no retry/queue.
- Variant axes (color vs. size) per product driven by mock data; real-data mapping later.
- Shipping fee is a flat free-≥500k rule; may need configurability later.