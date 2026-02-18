'use client';

import { Filter } from 'lucide-react';
import type { GemFilters } from '@/lib/types';
import { CATEGORIES } from '@/lib/constants';

type FilterPanelProps = {
  filters: GemFilters;
  onChange: (next: GemFilters) => void;
};

export function FilterPanel({ filters, onChange }: FilterPanelProps) {
  return (
    <aside className="w-full rounded-2xl border border-white/20 bg-slateglass p-4 shadow-glass backdrop-blur-md lg:w-80">
      <h2 className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-200">
        <Filter size={16} /> Filtros inteligentes
      </h2>
      <div className="space-y-3 text-sm">
        <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          Muy pocos reviews
          <input
            type="checkbox"
            checked={filters.veryFewReviews}
            onChange={(event) => onChange({ ...filters, veryFewReviews: event.target.checked })}
          />
        </label>
        <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          Abierto ahora
          <input
            type="checkbox"
            checked={filters.openNow}
            onChange={(event) => onChange({ ...filters, openNow: event.target.checked })}
          />
        </label>
        <label className="block rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          <span className="mb-2 block">Categoría</span>
          <select
            className="w-full rounded-lg border border-white/20 bg-slate-900/80 px-2 py-1"
            value={filters.category}
            onChange={(event) => onChange({ ...filters, category: event.target.value })}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'Todas' : category}
              </option>
            ))}
          </select>
        </label>
      </div>
    </aside>
  );
}
