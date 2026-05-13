import { database } from "../config/mongodb";
import { z } from "zod";
import { ObjectId } from "mongodb";
import { Wishlist } from "@/types";

const WishlistSchema = z.object({
  userId: z.string(),
  productId: z.string(),
});

interface NewWishlist {
  userId: string;
  productId: string;
}

class WishlistModel {
  static collection() {
    return database.collection<Wishlist>("wishlists");
  }

  static async getWishlistByUserId(userId: string) {
    const wishlist = await this.collection()
      .aggregate([
        {
          $match: { userId: userId },
        },
        {
          $lookup: {
            from: "products",
            localField: "productId",
            foreignField: "_id",
            as: "productData",
          },
        },
        {
          $unwind: "$productData",
        },
      ])
      .toArray();

    return wishlist;
  }

  static async addToWishlist(data: NewWishlist) {
    const newWishlist = WishlistSchema.parse(data);

    const result = await this.collection().insertOne(newWishlist);
    return result;
  }

  static async removeFromWishlist(id: string) {
    const result = await this.collection().deleteOne({ _id: new ObjectId(id) });
    return result;
  }
}

export default WishlistModel;
