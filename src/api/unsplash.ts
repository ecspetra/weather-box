import fallbackPhoto from '../assets/images/city-fallback.jpg';
import {UNSPLASH_ACCESS_KEY, UNSPLASH_URL} from '../config';
import {getJson} from './http';

interface RawSearch {
	results: Array<{urls: {raw: string}}>;
}

export type PhotoSize = 'card' | 'hero';

const SIZES: Record<PhotoSize, string> = {
	card: 'w=600&h=750',
	hero: 'w=1600&h=1400',
};

const cache = new Map<string, Promise<string | null>>();

const findPhoto = (city: string): Promise<string | null> => {
	const cached = cache.get(city);
	if (cached) return cached;

	const url = new URL('/search/photos', UNSPLASH_URL);
	url.searchParams.set('query', city);
	url.searchParams.set('per_page', '1');
	url.searchParams.set('orientation', 'portrait');
	url.searchParams.set('client_id', UNSPLASH_ACCESS_KEY);

	const request = getJson<RawSearch>(url)
		.then((data) => data.results[0]?.urls.raw ?? null)
		.catch(() => {
			cache.delete(city);
			return null;
		});
	cache.set(city, request);
	return request;
};

export const getCityPhoto = async (city: string, size: PhotoSize): Promise<string> => {
	const query = city.trim();
	if (!query || !UNSPLASH_ACCESS_KEY) return fallbackPhoto;
	const raw = await findPhoto(query);
	return raw ? `${raw}&fm=jpg&q=75&fit=crop&${SIZES[size]}` : fallbackPhoto;
};
