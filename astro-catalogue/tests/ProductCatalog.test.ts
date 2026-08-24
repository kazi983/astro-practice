import { describe, expect, test } from 'vitest';
import { ProductCatalog } from '../src/models/ProductCatalog';
import { Product } from '../src/models/Product';

const product1 = new Product({
  id: 1,
  title: 'Gold Ring Classic',
  slug: 'gold-ring-classic',
  price: 299.99,
  category: 'rings',
  image: '/images/gold-ring.jpg',
  description: 'A timeless 22K gold ring with a classic polished finish.',
  inStock: true,
});

describe('ProductCatalog', () => {
  test('creates a catalog correctly', () => {
    const product = new ProductCatalog();

    expect(product.getProductBySlug('gold-ring-classic')).toBe(product1);
    expect(product.getProductBySlug('gold-ring')).toBe(undefined);
  });
});
