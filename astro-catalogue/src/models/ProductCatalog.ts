import { Product } from './Product';
import products from '../data/products.json';

export class ProductCatalog {
  private readonly products: Product[];

  constructor() {
    this.products = products.map((item) => new Product(item));
  }

  getAllProducts(): Product[] {
    return [...this.products];
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.products.find((product) => product.slug === slug);
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter((product) => product.category === category);
  }
}
