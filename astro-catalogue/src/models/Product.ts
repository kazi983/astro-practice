import { type ProductData } from '../types/Product.interface';

export class Product {
  private id: number;
  private title: string;
  private slug: string;
  private price: number;
  private category: string;
  private image: string;
  private description: string;
  private inStock: boolean;

  constructor(product: ProductData) {
    this.id = product.id;
    this.title = product.title;
    this.slug = product.slug;
    this.price = product.price;
    this.category = product.category;
    this.image = product.image;
    this.description = product.description;
    this.inStock = product.inStock;
  }

  getFormattedPrice() {
    return this.price;
  }

  getSlug() {
    return this.slug;
  }

  getCategory() {
    return this.category;
  }

  isInStock() {
    return this.inStock;
  }
}
