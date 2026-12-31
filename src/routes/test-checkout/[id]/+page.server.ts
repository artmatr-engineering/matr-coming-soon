import { localOrder } from '$lib/server/local-checkout';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url, params, setHeaders }) => {
	setHeaders({ 'cache-control': 'no-store' });
	return { order: localOrder(url, params.id) };
};

export const actions: Actions = {
	default: async ({ url, params, request }) => {
		const order = localOrder(url, params.id);
		const action = (await request.formData()).get('action');
		if (order.status === 'pending') order.status = action === 'confirm' ? 'paid' : 'cancelled';
	}
};
