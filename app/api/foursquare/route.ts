import { NextRequest, NextResponse } from 'next/server';
import { SEARCH_RADIUS_METERS } from '@/lib/constants';
import type { Gem } from '@/lib/types';

const mapCategory = (categories: { id: number; name: string }[] = []) => {
  const lower = categories.map((category) => category.name.toLowerCase()).join(' ');
  if (lower.includes('coffee') || lower.includes('cafe')) return 'coffee';
  if (lower.includes('park') || lower.includes('garden')) return 'park';
  return 'restaurant';
};

export async function GET(request: NextRequest) {
  const lat = request.nextUrl.searchParams.get('lat');
  const lng = request.nextUrl.searchParams.get('lng');

  if (!lat || !lng) {
    return NextResponse.json({ error: 'lat y lng son requeridos' }, { status: 400 });
  }

  const apiKey = process.env.FOURSQUARE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'FOURSQUARE_API_KEY no configurado' }, { status: 500 });
  }

  const searchParams = new URLSearchParams({
    ll: `${lat},${lng}`,
    radius: String(SEARCH_RADIUS_METERS),
    limit: '50',
    fields:
      'fsq_id,name,categories,location,rating,popularity,photos,hours,stats,geocodes,closed_bucket,link'
  });

  try {
    const response = await fetch(`https://api.foursquare.com/v3/places/search?${searchParams.toString()}`, {
      headers: {
        Authorization: apiKey,
        accept: 'application/json'
      },
      next: { revalidate: 0 }
    });

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json({ error: `Foursquare error: ${text}` }, { status: response.status });
    }

    const data = await response.json();
    const gems: Gem[] = (data.results ?? []).map((place: any) => {
      const photo = place.photos?.[0];
      const reviewCount = Number(place.stats?.total_ratings ?? 0);
      const rating = Number(place.rating ?? 0);
      const category = mapCategory(place.categories);

      return {
        id: place.fsq_id,
        name: place.name,
        location: {
          lat: place.geocodes?.main?.latitude,
          lng: place.geocodes?.main?.longitude
        },
        rating,
        review_count: reviewCount,
        category,
        photo_url: photo ? `${photo.prefix}original${photo.suffix}` : '/placeholder.svg',
        address: place.location?.formatted_address ?? 'Dirección no disponible',
        is_open_now: place.hours?.open_now ?? false,
        is_gem: reviewCount < 50 && rating >= 4.5
      };
    });

    return NextResponse.json({ results: gems });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error desconocido' },
      { status: 500 }
    );
  }
}
