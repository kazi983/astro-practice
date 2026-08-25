import { Product } from '../models/Product';

export type PriceSortOrder = 'priceAsc' | 'priceDesc';

interface FormatProductsOptions {
  filterOutOutOfStock?: boolean;
  category?: string[];
  sortBy?: PriceSortOrder;
}

export function formatProducts(
  products: Product[],
  {
    filterOutOutOfStock = false,
    category: categories = [],
    sortBy: sortBy,
  }: FormatProductsOptions = {},
): Product[] {
  const filteredProducts = products.reduce((acc: Product[], product) => {
    if (filterOutOutOfStock && !product.isInStock()) {
      return acc;
    }

    if (categories.length > 0 && !categories.includes(product.category)) {
      return acc;
    }

    acc.push(product);

    return acc;
  }, []);

  if (sortBy === 'priceAsc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceDesc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return filteredProducts;
}
