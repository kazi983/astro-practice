import { describe, expect, test } from 'vitest';
import { Product } from '../src/models/Product';

describe('Product', () => {
  test('creates a product correctly', () => {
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

    expect(product1.getSlug()).toBe('gold-ring-classic');
  });
});
