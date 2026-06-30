import { Suspense } from 'react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/navbar';
import ItemCard from '@/components/item-card';
import CategoryTabs from '@/components/category-tabs';
import PetFilter from '@/components/pet-filter';
import { Skeleton } from '@/components/ui/skeleton';

async function getItems(category: string | null, petSize: string | null) {
  let query = supabase.from('items').select('*').order('price', { ascending: true });

  if (category && category !== 'all') {
    query = query.eq('category', category);
  }

  if (petSize && category === 'pets') {
    query = query.eq('pet_size', petSize);
  }

  const { data } = await query;
  return data || [];
}

function ItemGrid({ items }: { items: any[] }) {
  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-500 text-lg">No items found in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function ItemGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="bg-[#121215] border border-zinc-800 rounded-xl overflow-hidden">
          <Skeleton className="h-40 w-full" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <div className="flex justify-between">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function ItemsPage({
  searchParams,
}: {
  searchParams: { cat?: string; size?: string };
}) {
  const category = searchParams.cat || 'seeds';
  const petSize = searchParams.size || null;
  const items = await getItems(category, petSize);

  return (
    <div className="min-h-screen bg-[#09090B]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight uppercase font-heading text-white mb-2">
            Item Catalog
          </h1>
          <p className="text-sm text-zinc-500 uppercase tracking-widest">
            Browse our complete collection
          </p>
        </div>

        {/* Category Tabs */}
        <CategoryTabs activeCategory={category} />

        {/* Pet Filter */}
        {category === 'pets' && <PetFilter activeSize={petSize} />}

        {/* Items Grid */}
        <div className="mt-8">
          <Suspense fallback={<ItemGridSkeleton />}>
            <ItemGrid items={items} />
          </Suspense>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 bg-[#0c0c0f] mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xl font-black tracking-tighter uppercase font-heading text-brand-primary">
            NongkiStore
          </span>
          <span className="text-xs text-zinc-600 font-mono">
            &copy; 2025 NongkiStore. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
