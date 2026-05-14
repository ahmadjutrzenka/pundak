import { database } from "../config/mongodb";
import { z } from "zod";
import { ObjectId } from "mongodb";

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
    return database.collection("wishlists");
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
            as: "product",
          },
        },
        {
          $unwind: "$product",
        },
      ])
      .toArray();

    return wishlist;
  }

  static async addToWishlist(data: NewWishlist) {
    const newWishlist = WishlistSchema.parse(data);
    const result = await this.collection().insertOne({
      userId: newWishlist.userId,
      productId: new ObjectId(newWishlist.productId),
    });

    return result;
  }

  static async removeFromWishlist(id: string) {
    const result = await this.collection().deleteOne({ _id: new ObjectId(id) });
    return result;
  }
}

export default WishlistModel;
