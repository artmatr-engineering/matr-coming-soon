import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { error } from '@sveltejs/kit';
import { artworkPath } from './artwork';
import type { Product } from '$lib/pricing/config';
import type { OrderTotal } from '$lib/pricing/calculate';
import type { DiscountInfo } from '$lib/pricing/discount';

interface TestOrder {
	items: { product: Product; projectName: string; total: OrderTotal; artworkFileName: string }[];
	subtotal: number;
	discount: number;
	status: 'pending' | 'paid' | 'cancelled';
}

const uploads = new Map<string, { size: number; type: string; received: boolean }>();
const orders = new Map<string, TestOrder>();

export const localCheckout = dev && env.LOCAL_CHECKOUT === '1';

export function requireLocal(url: URL) {
	if (!localCheckout || !['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)) error(404);
}

function remember<T>(map: Map<string, T>, key: string, value: T) {
	map.set(key, value);
	const timer = setTimeout(() => map.delete(key), 60 * 60 * 1000);
	timer.unref();
}

export function prepareLocalUpload(file: { index: number; fileName: string; fileSize: number; fileType: string }) {
	const path = artworkPath(crypto.randomUUID(), file.index, file.fileName);
	remember(uploads, path, { size: file.fileSize, type: file.fileType, received: false });
	return { path, index: file.index, signedUrl: '/api/order/upload-url?local=' + encodeURIComponent(path) };
}

export async function receiveLocalUpload(request: Request, path: string) {
	const info = uploads.get(path);
	if (!info || info.received || info.type !== request.headers.get('content-type') ||
		Number(request.headers.get('content-length')) !== info.size) error(400, 'Invalid test upload');
	const reader = request.body?.getReader();
	if (!reader) error(400);
	let bytes = 0;
	while (true) {
		const chunk = await reader.read();
		if (chunk.done) break;
		bytes += chunk.value.byteLength;
		if (bytes > info.size) error(400);
	}
	if (bytes !== info.size) error(400);
	info.received = true;
	return new Response(null, { status: 204 });
}

export function localDiscount(code: string): DiscountInfo {
	if (code.toUpperCase() !== 'TEST10') throw new Error('Local testing accepts TEST10 only.');
	return { title: 'Test discount', valueType: 'PERCENTAGE', value: 0.1 };
}

export function createLocalOrder(id: string, order: TestOrder) {
	remember(orders, id, order);
	return { ok: true, orderId: id, invoiceUrl: '/test-checkout/' + id };
}

export function hasLocalUpload(path: string) {
	return uploads.get(path)?.received === true;
}

export function localOrder(url: URL, id: string) {
	requireLocal(url);
	return orders.get(id) ?? error(404, 'This local test order has expired.');
}
