'use client';

import { Item, rarityConfig } from '@/lib/supabase';
import { MessageCircle } from 'lucide-react';

interface ItemCardProps {
  item: Item;
  whatsappNumber?: string;
}

export default function ItemCard({ item, whatsappNumber = '6281234567890' }: ItemCardProps) {
  const rarity = rarityConfig[item.rarity];
  const rarityColor = rarity.color;
  const glowClass = rarity.glow;

  const priceFormatted = item.price >= 1000
    ? `${(item.price / 1000).toFixed(1)}K`
    : item.price.toString();

  const sizeLabel = item.pet_size
    ? item.pet_size.charAt(0).toUpperCase() + item.pet_size.slice(1)
    : null;

  const whatsappMessage = `Hi NongkiStore! I'm interested in buying *${item.name}* (${item.rarity.toUpperCase()}${item.pet_size ? ` - ${sizeLabel}` : ''}) for ${item.price.toLocaleString()} sheckles. Is it available?`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div
      className={`group relative bg-[#121215] border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:${glowClass} hover:border-[${rarityColor}]/30`}
      style={{
        boxShadow: '0 0 0 rgba(0,0,0,0)',
      }}
      data-testid="item-card-container"
    >
      {/* Hover glow effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px ${rarityColor}10` }}
      />

      {/* Image placeholder area */}
      <div
        className="relative h-40 w-full flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: `${rarityColor}10` }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ backgroundColor: `${rarityColor}50` }}
        />
        {/* Rarity icon/glow */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${rarityColor}20`, border: `2px solid ${rarityColor}40` }}
        >
          <span className="text-3xl font-black font-heading" style={{ color: rarityColor }}>
            {item.name.charAt(0)}
          </span>
        </div>
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-4 left-4 w-1 h-1 rounded-full animate-float" style={{ backgroundColor: rarityColor, opacity: 0.6, animationDelay: '0s' }} />
          <div className="absolute top-8 right-8 w-1.5 h-1.5 rounded-full animate-float" style={{ backgroundColor: rarityColor, opacity: 0.4, animationDelay: '1s' }} />
          <div className="absolute bottom-6 left-1/2 w-1 h-1 rounded-full animate-float" style={{ backgroundColor: rarityColor, opacity: 0.5, animationDelay: '2s' }} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Name + size */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-100 font-heading truncate">{item.name}</h3>
          {sizeLabel && (
            <span className="text-xs font-mono text-zinc-500 bg-zinc-800 px-2 py-0.5">
              {sizeLabel}
            </span>
          )}
        </div>

        {/* Rarity badge */}
        <div className="flex items-center justify-between">
          <span
            className="text-[10px] font-black uppercase tracking-[0.2em] px-2 py-1 border"
            style={{
              color: rarityColor,
              backgroundColor: `${rarityColor}10`,
              borderColor: `${rarityColor}30`,
            }}
          >
            {rarity.label}
          </span>
          <span className="text-sm font-mono text-brand-accent font-bold" data-testid="item-card-price">
            {priceFormatted} <span className="text-xs text-zinc-500">SKL</span>
          </span>
        </div>

        {/* WhatsApp Buy Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#25D366] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#20bd5a] hover:scale-[1.02] transition-all duration-200"
          data-testid="item-card-whatsapp-button"
        >
          <MessageCircle className="w-4 h-4" />
          Beli via WhatsApp
        </a>
      </div>
    </div>
  );
}
