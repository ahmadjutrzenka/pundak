import errorHandler from "@/helpers/errorHandler";
import WishlistModel from "@/db/models/WishlistModel";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const result = await WishlistModel.removeFromWishlist(id);

    if (result.deletedCount === 0) {
      return Response.json(
        { message: "Wishlist item not found" },
        { status: 404 },
      );
    }

    return Response.json({ message: "Wishlist item removed successfully" });
  } catch (error) {
    return errorHandler(error);
  }
}
