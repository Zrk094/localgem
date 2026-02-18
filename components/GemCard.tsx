'use client';

import Image from 'next/image';
import { ExternalLink, Heart, MapPin, Star } from 'lucide-react';
import type { Gem } from '@/lib/types';

type GemCardProps = {
  gem: Gem;
  onToggleFavorite: (gem: Gem) => void;
  isFavorite: boolean;
};

export function GemCard({ gem, onToggleFavorite, isFavorite }: GemCardProps) {
  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${gem.location.lat},${gem.location.lng}`;

  return (
    <div className="w-72 overflow-hidden rounded-2xl border border-white/20 bg-slateglass/90 p-3 shadow-glass backdrop-blur-md">
      <div className="relative h-32 w-full overflow-hidden rounded-xl">
        <Image src={gem.photo_url} alt={gem.name} fill className="object-cover" />
      </div>
      <div className="mt-3 space-y-2">
        <h3 className="line-clamp-1 text-base font-semibold">{gem.name}</h3>
        <div className="flex items-center gap-2 text-xs text-slate-200">
          <Star size={14} className="text-amber-300" />
          <span>{gem.rating.toFixed(1)}</span>
          <span>· {gem.review_count} reseñas</span>
        </div>
        <p className="line-clamp-2 flex items-center gap-1 text-xs text-slate-300">
          <MapPin size={13} className="min-w-3" />
          {gem.address}
        </p>
        <div className="flex gap-2 pt-1">
          <button
            onClick={() => onToggleFavorite(gem)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs transition hover:bg-white/20"
          >
            <Heart size={14} className={isFavorite ? 'fill-rose-500 text-rose-500' : ''} />
            {isFavorite ? 'Guardada' : 'Guardar'}
          </button>
          <a
            href={googleMapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-3 py-2 text-xs transition hover:bg-cyan-500/30"
          >
            Ir <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
