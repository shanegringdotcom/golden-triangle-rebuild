import raw from './trips.json';

export type Waypoint = { name: string; lat: number; lng: number; overnight?: boolean };
export type Day = {
  day: number; title: string; km: number | null; time: string | null; overnight: string | null;
  meals: string | null; terrain: string | null; body: string | null;
  stops: { time: string | null; title: string; km: number | null; body: string | null }[];
};
export type Trip = {
  slug: string; name: string; tagline: string; kind: 'day' | 'multi' | 'custom';
  style: 'scooter' | 'road' | 'offroad' | 'mixed'; laos: boolean; base: string;
  days: number; nights: number | null; distanceKm: number | null; difficulty: string | null;
  groupSize: string; category: string | null; tags: string[]; priceThb: number | null; priceUnit: string | null;
  extras: string[]; bikes: string[]; highlights: string[]; route: string[]; itinerary: Day[];
  included: string[]; excluded: string[]; faqs: { q: string; a: string }[]; hero: string | null;
  gallery: string[]; waypoints: Waypoint[];
};

export const trips = raw as Trip[];
export const bySlug = (s: string) => trips.find((t) => t.slug === s);

export const styleName: Record<string, string> = { scooter: 'Scooter', road: 'Road', offroad: 'Off-road', mixed: 'Any bike' };

// Resize any trip image URL (current site's CDN or Unsplash).
export function img(url: string | null | undefined, w = 1400): string {
  if (!url) return '';
  if (url.startsWith('file_')) return `https://hercules-cdn.com/cdn-cgi/image/w=${w},quality=72,fit=scale-down,format=auto/${url}`;
  if (url.includes('hercules-cdn.com')) return url.replace(/\/cdn-cgi\/image\/[^/]+\//, `/cdn-cgi/image/w=${w},quality=72,fit=scale-down,format=auto/`);
  if (url.includes('images.unsplash.com')) return url.replace(/([?&])w=\d+/, `$1w=${w}`);
  return url;
}
