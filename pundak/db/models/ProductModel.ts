import { Product } from "@/types";
import { database } from "../config/mongodb";

class ProductModel {
  static collection() {
    return database.collection<Product>("products");
  }

  static async getAll(search: string = "", page: number = 1) {
    const limit = 8;
    const skip = (page - 1) * limit;
    const products = await this.collection()
      .aggregate([
        {
          $match: {
            name: { $regex: search, $options: "i" },
          },
        },
        {
          $skip: skip,
        },
        {
          $limit: limit,
        },
      ])
      .toArray();

    return products;
  }

  static async getBySlug(slug: string) {
    const product = await this.collection().findOne({ slug });
    return product;
  }

  static async getFeatured(limit: number = 6) {
    const products = await this.collection().find().limit(limit).toArray();
    return products;
  }
}

export default ProductModel;
