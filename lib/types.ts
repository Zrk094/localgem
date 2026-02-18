export type Gem = {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  rating: number;
  review_count: number;
  category: string;
  photo_url: string;
  address: string;
  is_open_now: boolean;
  is_gem: boolean;
};

export type GemFilters = {
  veryFewReviews: boolean;
  openNow: boolean;
  category: string;
};
