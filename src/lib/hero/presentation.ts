import { dev } from '$app/environment';

// Set to 'bodoni' to restore the original inline treatment and green button.
const defaultPresentation = 'card';

export function heroPresentation(url: URL) {
	const variant = dev ? url.searchParams.get('wordmark') : null;
	return variant === 'bodoni' || variant === 'gill' ? variant : defaultPresentation;
}
