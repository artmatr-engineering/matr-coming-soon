import { dev } from '$app/environment';

export function homeConcept(url: URL) {
	if (url.pathname !== '/') return null;
	if (dev) {
		const concept = url.searchParams.get('hero');
		if (concept === 'a' || concept === 'b') return concept;
		if (concept === 'c' || url.searchParams.has('wordmark')) return null;
	}
	return 'b2';
}

// Set to 'bodoni' to restore the original inline treatment and green button.
const defaultPresentation = 'card';

export function heroPresentation(url: URL) {
	const variant = dev ? url.searchParams.get('wordmark') : null;
	return variant === 'bodoni' || variant === 'gill' ? variant : defaultPresentation;
}
