import Link from 'next/link';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import ItemCard from '@/components/item-card';

async function getBestSellers() {
  const { data } = await supabase
    .from('items')
    .select('*')
    .eq('is_best_seller', true)
    .order('rarity', { ascending: false })
    .limit(8);
  return data || [];
}

async function getCounts() {
  const { data } = await supabase
    .from('items')
    .select('category', { count: 'exact' });
  return {
    seeds: data?.filter(i => i.category === 'seeds').length || 0,
    pets: data?.filter(i => i.category === 'pets').length || 0,
    gear: data?.filter(i => i.category === 'gear').length || 0,
    sheckles: data?.filter(i => i.category === 'sheckles').length || 0,
  };
}

export default async function Home() {
  const bestSellers = await getBestSellers();
  const counts = await getCounts();

  const Navbar = (await import('@/components/navbar')).default;

  return (
    <div className="min-h-screen bg-[#09090B]">
      <Navbar />
      {/* Hero Section */}
      <section
        className="relative min-h-[85vh] flex items-center justify-center overflow-hidden noise-overlay"
        data-testid="hero-section"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1630695230041-8909e3204778?w=1920)' }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-primary/5 blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-brand-accent/5 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-brand-primary/30 bg-brand-primary/5 mb-6">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-xs font-mono uppercase tracking-widest text-brand-primary">
              Premium Gaming Marketplace
            </span>
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase font-heading text-white mb-6"
            data-testid="hero-heading"
          >
            Selamat Datang di{' '}
            <span className="text-brand-primary neon-glow">NongkiStore</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Your ultimate destination for virtual game items. Rare seeds, legendary pets,
            powerful gear, and sheckles — all in one epic marketplace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/items"
              className="group flex items-center gap-3 px-8 py-4 bg-brand-primary text-black font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all"
            >
              Explore Items
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/items?cat=sheckles"
              className="flex items-center gap-3 px-8 py-4 border border-zinc-700 text-zinc-300 font-bold text-sm uppercase tracking-widest hover:border-brand-accent hover:text-brand-accent transition-all"
            >
              Buy Sheckles
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-zinc-600" />
        </div>
      </section>

      {/* Categories Stats Bar */}
      <section className="border-y border-zinc-800 bg-[#0c0c0f]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-zinc-800">
            {[
              { label: 'Seeds', count: counts.seeds, icon: '🌱' },
              { label: 'Pets', count: counts.pets, icon: '🐾' },
              { label: 'Gear', count: counts.gear, icon: '⚔️' },
              { label: 'Sheckles', count: counts.sheckles, icon: '💎' },
            ].map((cat) => (
              <Link
                key={cat.label}
                href={`/items?cat=${cat.label.toLowerCase()}`}
                className="flex flex-col items-center py-8 hover:bg-zinc-800/30 transition-colors"
              >
                <span className="text-2xl mb-2">{cat.icon}</span>
                <span className="text-2xl font-black font-heading text-white">{cat.count}</span>
                <span className="text-xs font-medium uppercase tracking-widest text-zinc-500 mt-1">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase font-heading text-white mb-2">
                Best Sellers
              </h2>
              <p className="text-sm text-zinc-500 uppercase tracking-widest">
                Most sought-after items this week
              </p>
            </div>
            <Link
              href="/items"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-primary/80 transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link
              href="/items"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-primary/80 transition-colors"
            >
              View All Items <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase font-heading text-white mb-4">
            Ready to upgrade your inventory?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
            Browse our complete catalog of seeds, pets, gear, and sheckles. Find the perfect items for your gaming adventure.
          </p>
          <Link
            href="/items"
            className="inline-flex items-center gap-3 px-8 py-4 bg-brand-accent text-black font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all"
          >
            Browse Full Catalog
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 bg-[#0c0c0f]">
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
