import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('$env/dynamic/private', () => ({
	env: {
		SHOPIFY_STORE_DOMAIN: 'test.myshopify.com',
		SHOPIFY_ADMIN_API_ACCESS_TOKEN: 'token',
		SHOPIFY_ROLLED_VARIANT_ID: '10',
		SHOPIFY_STRETCHED_VARIANT_ID: '20',
		SHOPIFY_TUXEDO_VARIANT_ID: '30'
	}
}));

import { createDraftOrder } from './shopify';

const gid = (id: string) => `gid://shopify/ProductVariant/${id}`;

function mockShopify() {
	const inputs: { lineItems: { variantId: string; customAttributes: { key: string; value: string }[] }[] }[] = [];
	vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
		const { query, variables } = JSON.parse(String(init.body));
		if (query.includes('VariantTiers')) {
			const base = variables.id.split('/').pop();
			const nodes = [2, 3, 6].map((value, i) => ({
				id: gid(`${base}${i}`),
				inventoryItem: { measurement: { weight: { value, unit: 'POUNDS' } } }
			}));
			return Response.json({ data: { productVariant: { product: { variants: { nodes } } } } });
		}
		inputs.push(variables.input);
		return Response.json({
			data: { draftOrderCreate: { draftOrder: { id: 'draft', invoiceUrl: 'https://test.myshopify.com/i' }, userErrors: [] } }
		});
	});
	return inputs;
}

const item = (product: 'oil-edition' | 'tuxedo-original', widthIn: number, heightIn: number) => ({
	product,
	projectName: 'Test',
	widthIn,
	heightIn,
	options: [],
	quantity: 1,
	unitPriceCents: 10000
});

afterEach(() => vi.unstubAllGlobals());

describe('createDraftOrder', () => {
	it('picks the Tuxedo Original weight variant the same way as Oil Edition', async () => {
		const inputs = mockShopify();
		for (const size of [10, 24, 48]) {
			await createDraftOrder({ items: [item('oil-edition', size, size), item('tuxedo-original', size, size)] });
		}
		const tiers = inputs.map(({ lineItems }) => lineItems.map((line) => line.variantId.split('/').pop()!));
		for (const [oil, tuxedo] of tiers) {
			expect(oil.slice(0, 2)).toBe('10');
			expect(tuxedo.slice(0, 2)).toBe('30');
			expect(tuxedo.slice(2)).toBe(oil.slice(2));
		}
		expect(new Set(tiers.map(([, tuxedo]) => tuxedo)).size).toBeGreaterThan(1);
	});

	it('labels the product and rounds converted sizes', async () => {
		const inputs = mockShopify();
		await createDraftOrder({ items: [item('tuxedo-original', 30 / 2.54, 40 / 2.54)] });
		const attributes = Object.fromEntries(inputs[0].lineItems[0].customAttributes.map(({ key, value }) => [key, value]));
		expect(attributes.Product).toBe('Tuxedo Original');
		expect(attributes.Size).toBe('11.81 x 15.75 in');
	});
});
