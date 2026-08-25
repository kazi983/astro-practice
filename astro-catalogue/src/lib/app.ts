import { Product } from '../models/Product';

type PriceSortOrder = 'asc' | 'desc';

interface FormatProductsOptions {
  filterOutOutOfStock?: boolean;
  category?: string[];
  sortByPrice?: PriceSortOrder;
}

export function formatProducts(
  products: Product[],
  {
    filterOutOutOfStock = false,
    category: categories = [],
    sortByPrice,
  }: FormatProductsOptions = {},
): Product[] {
  const filteredProducts = products.reduce((acc: Product[], product) => {
    if (filterOutOutOfStock && !product.isInStock()) {
      return acc;
    }

    if (categories) {
      for (const category of categories) {
        if (product.category !== category) {
          return acc;
        }
      }
    }

    if (sortByPrice) {
    }

    acc.push(product);

    return acc;
  }, []);

  if (sortByPrice === 'asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortByPrice === 'desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return filteredProducts;
}
