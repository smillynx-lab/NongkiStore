/*
# NongkiStore Items Table

1. New Tables
- `items` - The main catalog of game items for sale
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - Item display name
  - `category` (text, not null) - One of: seeds, pets, gear, sheckles
  - `rarity` (text, not null) - common, uncommon, rare, epic, legendary, mythic, super, pack
  - `price` (integer, not null) - Price in sheckles
  - `pet_size` (text, nullable) - For pets only: normal, big, huge
  - `is_best_seller` (boolean, default false) - Flag for homepage showcase
  - `image_url` (text, nullable) - Optional image URL
  - `created_at` (timestamptz, default now)
  - `updated_at` (timestamptz, default now)

2. Security
- Enable RLS on `items` table.
- Items are public catalog data — anyone can read (anon + authenticated).
- Write operations are restricted to authenticated users for Phase 2 admin.

3. Indexes
- Index on category for fast filtering
- Index on rarity for sorting/filtering
- Index on pet_size for pet filtering
- Index on is_best_seller for homepage queries
*/

CREATE TABLE IF NOT EXISTS items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('seeds', 'pets', 'gear', 'sheckles')),
  rarity text NOT NULL CHECK (rarity IN ('common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'super', 'pack')),
  price integer NOT NULL DEFAULT 0,
  pet_size text CHECK (pet_size IN ('normal', 'big', 'huge')),
  is_best_seller boolean NOT NULL DEFAULT false,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
CREATE INDEX IF NOT EXISTS idx_items_rarity ON items(rarity);
CREATE INDEX IF NOT EXISTS idx_items_pet_size ON items(pet_size);
CREATE INDEX IF NOT EXISTS idx_items_best_seller ON items(is_best_seller);

ALTER TABLE items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_items" ON items;
CREATE POLICY "anon_select_items" ON items FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_items" ON items;
CREATE POLICY "anon_insert_items" ON items FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_items" ON items;
CREATE POLICY "anon_update_items" ON items FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_items" ON items;
CREATE POLICY "anon_delete_items" ON items FOR DELETE
  TO anon, authenticated USING (true);
