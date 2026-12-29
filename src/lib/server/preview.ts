import { env } from '$env/dynamic/private';

export function isReviewPreview(url: URL) {
	return env.VERCEL_ENV === 'preview' ||
		(!env.VERCEL_ENV && url.hostname.endsWith('.vercel.app'));
}
