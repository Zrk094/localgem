# Local Gem Finder

Aplicación web en Next.js + Tailwind + Lucide React para encontrar lugares únicos (restaurantes, parques y cafés) con pocas reseñas y alta calificación.

## Stack
- Next.js (App Router)
- Tailwind CSS
- Lucide React
- Mapbox GL JS
- API de Foursquare (v3)

## Variables de entorno
Crea `.env.local`:

```bash
NEXT_PUBLIC_MAPBOX_TOKEN=tu_token_mapbox
FOURSQUARE_API_KEY=tu_api_key_foursquare
```

## Ejecutar

```bash
npm install
npm run dev
```

> El proyecto ya queda configurado para correr en el puerto **4444**.

Abrir `http://localhost:4444`.

## Estructura de gema

```json
{
  "id": "string",
  "name": "string",
  "location": { "lat": 0, "lng": 0 },
  "rating": 4.7,
  "review_count": 18,
  "category": "coffee",
  "photo_url": "https://...",
  "is_gem": true
}
```

## Flujo de usuario
1. Onboarding con permiso de ubicación.
2. Exploración en mapa (radio de 5km) usando Foursquare.
3. Filtros inteligentes para gemas, abierto ahora y categoría.
4. Detalle al tocar marcador.
5. Favoritos en LocalStorage.
