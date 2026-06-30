import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Item = {
  id: string;
  name: string;
  category: 'seeds' | 'pets' | 'gear' | 'sheckles';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'super' | 'pack';
  price: number;
  pet_size: 'normal' | 'big' | 'huge' | null;
  is_best_seller: boolean;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

export const rarityConfig = {
  common: { color: '#71717A', label: 'COMMON', glow: 'shadow-zinc-500/20' },
  uncommon: { color: '#22C55E', label: 'UNCOMMON', glow: 'shadow-green-500/20' },
  rare: { color: '#3B82F6', label: 'RARE', glow: 'shadow-blue-500/20' },
  epic: { color: '#A855F7', label: 'EPIC', glow: 'shadow-purple-500/20' },
  legendary: { color: '#F59E0B', label: 'LEGENDARY', glow: 'shadow-amber-500/20' },
  mythic: { color: '#EF4444', label: 'MYTHIC', glow: 'shadow-red-500/20' },
  super: { color: '#06B6D4', label: 'SUPER', glow: 'shadow-cyan-500/20' },
  pack: { color: '#EAB308', label: 'PACK', glow: 'shadow-yellow-500/20' },
} as const;

export const categoryIcons: Record<string, string> = {
  seeds: '🌱',
  pets: '🐾',
  gear: '⚔️',
  sheckles: '💎',
};

export const categoryLabels: Record<string, string> = {
  seeds: 'Seeds',
  pets: 'Pets',
  gear: 'Gear',
  sheckles: 'Sheckles',
};
