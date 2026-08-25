import { type ProductData } from '../types/Product.interface';

export class Product {
  private readonly _id: number;
  private readonly _title: string;
  private readonly _slug: string;
  private readonly _price: number;
  private readonly _category: string;
  private readonly _image: string;
  private readonly _description: string;
  private readonly _inStock: boolean;

  constructor(product: ProductData) {
    this._id = product.id;
    this._title = product.title;
    this._slug = product.slug;
    this._price = product.price;
    this._category = product.category;
    this._image = product.image;
    this._description = product.description;
    this._inStock = product.inStock;
  }

  get title() {
    return this._title;
  }

  get slug() {
    return this._slug;
  }

  get price() {
    return this._price;
  }

  get category() {
    return this._category;
  }

  get image() {
    return this._image;
  }

  get description() {
    return this._description;
  }

  getFormattedPrice() {
    return new Intl.NumberFormat().format(this.price);
  }

  isInStock() {
    return this._inStock;
  }
}
