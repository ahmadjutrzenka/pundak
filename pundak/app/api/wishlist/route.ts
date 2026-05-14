import errorHandler from "@/helpers/errorHandler";
import WishlistModel from "@/db/models/WishlistModel";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const userId = request.headers.get("X-User-Id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const wishlist = await WishlistModel.getWishlistByUserId(userId);
    return NextResponse.json(wishlist);
  } catch (error) {
    return errorHandler(error);
  }
}

export async function POST(request: Request) {
  try {
    const userId = request.headers.get("X-User-Id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { productId } = body;

    const wishlistItem = await WishlistModel.addToWishlist({
      userId,
      productId,
    });

    return NextResponse.json(wishlistItem);
  } catch (error) {
    return errorHandler(error);
  }
}
