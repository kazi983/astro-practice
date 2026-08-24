import { Product } from './Product';
import products from '../data/products.json';

export class ProductCatalog {
  private products: Product[];

  constructor() {
    this.products = products.map((item) => new Product(item));
  }
  getAllProducts(): Product[] {
    return this.products;
  }
  getProductBySlug(slug: string): Product | undefined {
    return this.products.filter((product) => product.getSlug() === slug)[0];
  }
  getProductsByCatalog(category: string): Product[] {
    return this.products.filter(
      (product) => product.getCategory() === category,
    );
  }
}
