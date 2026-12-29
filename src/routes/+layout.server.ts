import type { LayoutServerLoad } from './$types';
import { signSession } from '$lib/server/security';
import { isReviewPreview } from '$lib/server/preview';

export const load: LayoutServerLoad = async ({ cookies, url }) => {
	return {
		reviewPreview: isReviewPreview(url),
		formToken: signSession(),
		cookieNoticeDismissed: cookies.get('cookie-notice-dismissed') === '1'
	};
};
