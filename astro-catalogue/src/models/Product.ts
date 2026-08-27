import { type ProductData } from '../types/Product.interface';

export class Product {
  constructor(private readonly data: ProductData) {}

  get title() {
    return this.data.title;
  }

  get slug() {
    return this.data.slug;
  }

  get price() {
    return this.data.price;
  }

  get category() {
    return this.data.category;
  }

  get image() {
    return this.data.image;
  }

  get description() {
    return this.data.description;
  }

  get inStock() {
    return this.data.inStock;
  }

  getFormattedPrice() {
    return new Intl.NumberFormat().format(this.price);
  }
}
