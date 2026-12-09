/*
# Create orders table (single-tenant, no auth)

1. Plain-English summary
   This migration creates a table that stores order history for the Shopee-style
   demo app. The app has no sign-in, so there is one shared order history.

2. New Tables
   - `orders`
     - `id` (uuid, primary key)
     - `code` (text, unique, human-readable order code, e.g. SP-20261207-XXXX)
     - `status` (text, one of: pending, shipping, delivered)
     - `items` (jsonb array of order items: product id, name, image, variant, price, quantity)
     - `address` (jsonb: recipient name, phone, full address)
     - `payment_method` (text: cod or bank_transfer)
     - `subtotal` (numeric, price before discount)
     - `discount` (numeric, voucher discount amount)
     - `shipping_fee` (numeric)
     - `total` (numeric, final amount)
     - `voucher_code` (text, nullable)
     - `created_at` (timestamp)

3. Security
   - Enable RLS on `orders`.
   - Grant SELECT, INSERT to anon + authenticated (app is single-tenant, no sign-in).
   - Four separate policies allowing anon/authenticated full CRUD on this shared demo data.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  address jsonb NOT NULL,
  payment_method text NOT NULL,
  subtotal numeric NOT NULL DEFAULT 0,
  discount numeric NOT NULL DEFAULT 0,
  shipping_fee numeric NOT NULL DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  voucher_code text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_orders" ON orders;
CREATE POLICY "anon_select_orders" ON orders FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_orders" ON orders;
CREATE POLICY "anon_update_orders" ON orders FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_orders" ON orders;
CREATE POLICY "anon_delete_orders" ON orders FOR DELETE
TO anon, authenticated USING (true);
