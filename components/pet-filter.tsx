'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const sizes = [
  { key: 'normal', label: 'Normal' },
  { key: 'big', label: 'Big' },
  { key: 'huge', label: 'Huge' },
] as const;

interface PetFilterProps {
  activeSize: string | null;
}

export default function PetFilter({ activeSize }: PetFilterProps) {
  const searchParams = useSearchParams();
  const currentCat = searchParams.get('cat') || 'pets';

  return (
    <div className="flex items-center gap-2 mb-4" data-testid="pet-size-filter-container">
      <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mr-2">Size:</span>
      {sizes.map(({ key, label }) => {
        const isActive = activeSize === key;
        return (
          <Link
            key={key}
            href={`/items?cat=${currentCat}${key === 'normal' ? '&size=normal' : key === 'big' ? '&size=big' : '&size=huge'}`}
            className={`
              px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all
              ${isActive
                ? 'bg-brand-primary text-black'
                : 'bg-zinc-800/50 text-zinc-400 hover:text-zinc-200 border border-zinc-700'
              }
            `}
          >
            {label}
          </Link>
        );
      })}
      {activeSize && (
        <Link
          href={`/items?cat=${currentCat}`}
          className="px-3 py-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          Clear
        </Link>
      )}
    </div>
  );
}
