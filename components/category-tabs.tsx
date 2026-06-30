'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { categoryLabels } from '@/lib/supabase';
import { Sprout, PawPrint, Sword, Gem } from 'lucide-react';

const categories = [
  { key: 'seeds', icon: Sprout, label: categoryLabels.seeds },
  { key: 'pets', icon: PawPrint, label: categoryLabels.pets },
  { key: 'gear', icon: Sword, label: categoryLabels.gear },
  { key: 'sheckles', icon: Gem, label: categoryLabels.sheckles },
] as const;

interface CategoryTabsProps {
  activeCategory: string;
}

export default function CategoryTabs({ activeCategory }: CategoryTabsProps) {
  const searchParams = useSearchParams();
  const currentSize = searchParams.get('size');

  return (
    <div className="border-b border-zinc-800 mb-6" data-testid="category-tab-list">
      <div className="flex gap-1 overflow-x-auto pb-px">
        {categories.map(({ key, icon: Icon, label }) => {
          const isActive = activeCategory === key;
          const sizeParam = key === 'pets' && currentSize ? `&size=${currentSize}` : '';

          return (
            <Link
              key={key}
              href={`/items?cat=${key}${sizeParam}`}
              data-testid="category-tab-trigger"
              className={`
                relative flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-wider
                transition-colors whitespace-nowrap
                ${isActive ? 'text-brand-primary' : 'text-zinc-500 hover:text-zinc-300'}
              `}
            >
              <Icon className="w-4 h-4" />
              {label}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary shadow-[0_0_10px_#00E5FF]" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
