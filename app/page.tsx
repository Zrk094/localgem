'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import mapboxgl, { Marker } from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { LocateFixed, Search, Sparkles } from 'lucide-react';
import { FilterPanel } from '@/components/FilterPanel';
import { GemCard } from '@/components/GemCard';
import { DEFAULT_CENTER, FAVORITES_STORAGE_KEY } from '@/lib/constants';
import type { Gem, GemFilters } from '@/lib/types';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';

const defaultFilters: GemFilters = {
  veryFewReviews: true,
  openNow: false,
  category: 'all'
};

export default function HomePage() {
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const markersRef = useRef<Marker[]>([]);

  const [query, setQuery] = useState('');
  const [gems, setGems] = useState<Gem[]>([]);
  const [selectedGem, setSelectedGem] = useState<Gem | null>(null);
  const [favorites, setFavorites] = useState<Gem[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [filters, setFilters] = useState<GemFilters>(defaultFilters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: DEFAULT_CENTER,
      zoom: 12
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl(), 'bottom-right');

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  const fetchGems = async (lat: number, lng: number) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/foursquare?lat=${lat}&lng=${lng}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'No se pudieron cargar las gemas');
      setGems(data.results ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocalización no soportada en este navegador.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const next = { lat: coords.latitude, lng: coords.longitude };
        setUserLocation(next);
        mapRef.current?.flyTo({ center: [next.lng, next.lat], zoom: 13 });
        fetchGems(next.lat, next.lng);
      },
      () => setError('No se pudo obtener tu ubicación.')
    );
  };

  useEffect(() => {
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    if (!mapRef.current) return;

    filteredGems.forEach((gem) => {
      const el = document.createElement('button');
      el.className = 'h-4 w-4 rounded-full border border-cyan-200 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]';
      el.title = gem.name;
      el.onclick = () => setSelectedGem(gem);

      const marker = new mapboxgl.Marker(el).setLngLat([gem.location.lng, gem.location.lat]).addTo(mapRef.current!);
      markersRef.current.push(marker);
    });
  }, [gems, filters]);

  const filteredGems = useMemo(() => {
    return gems.filter((gem) => {
      if (filters.veryFewReviews && gem.review_count >= 50) return false;
      if (filters.openNow && !gem.is_open_now) return false;
      if (filters.category !== 'all' && gem.category !== filters.category) return false;
      if (query && !gem.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [gems, filters, query]);

  const toggleFavorite = (gem: Gem) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === gem.id);
      return exists ? prev.filter((item) => item.id !== gem.id) : [...prev, gem];
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden p-4 lg:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/20 bg-slateglass p-4 shadow-glass backdrop-blur-md">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-200">
            <Sparkles size={14} /> Local Gem Finder
          </p>
          <h1 className="text-2xl font-bold">Descubre joyas locales con pocas reseñas y gran rating</h1>
        </div>
        <button
          onClick={requestLocation}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/40 bg-cyan-500/20 px-4 py-2 text-sm hover:bg-cyan-500/30"
        >
          <LocateFixed size={16} /> Detectar ubicación
        </button>
      </div>

      <section className="grid gap-4 lg:grid-cols-[320px_1fr_320px]">
        <FilterPanel filters={filters} onChange={setFilters} />

        <div className="relative min-h-[70vh] overflow-hidden rounded-2xl border border-white/20 bg-slate-900/40 shadow-glass">
          <div className="absolute left-3 top-3 z-10 flex w-[min(90%,360px)] items-center gap-2 rounded-xl border border-white/20 bg-slate-900/70 p-2 backdrop-blur-sm">
            <Search size={16} className="text-slate-300" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar cafetería, parque, restaurante..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <div ref={mapContainerRef} className="h-full min-h-[70vh] w-full" />
          {(loading || error) && (
            <div className="absolute bottom-3 left-3 rounded-xl border border-white/20 bg-slate-950/80 px-3 py-2 text-xs backdrop-blur-sm">
              {loading ? 'Cargando gemas cercanas...' : error}
            </div>
          )}
        </div>

        <aside className="space-y-3">
          <div className="rounded-2xl border border-white/20 bg-slateglass p-4 shadow-glass backdrop-blur-md">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-200">Resumen</h2>
            <p className="text-sm">Gemas visibles: {filteredGems.length}</p>
            <p className="text-sm">Favoritas: {favorites.length}</p>
            {userLocation && (
              <p className="text-xs text-slate-300">
                Ubicación: {userLocation.lat.toFixed(3)}, {userLocation.lng.toFixed(3)}
              </p>
            )}
          </div>
          {selectedGem ? (
            <GemCard
              gem={selectedGem}
              onToggleFavorite={toggleFavorite}
              isFavorite={favorites.some((item) => item.id === selectedGem.id)}
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-4 text-sm text-slate-300">
              Haz clic en un marcador para ver detalles.
            </div>
          )}
          <div className="rounded-2xl border border-white/20 bg-slateglass p-4 shadow-glass backdrop-blur-md">
            <h3 className="mb-2 text-sm font-semibold">Favoritos guardados</h3>
            <ul className="space-y-1 text-sm text-slate-300">
              {favorites.slice(0, 5).map((fav) => (
                <li key={fav.id} className="truncate">
                  • {fav.name}
                </li>
              ))}
              {!favorites.length && <li>No hay favoritas aún.</li>}
            </ul>
          </div>
        </aside>
      </section>
    </main>
  );
}
