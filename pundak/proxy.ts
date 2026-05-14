import { cookies } from "next/headers";
import errorHandler from "./helpers/errorHandler";
import { verify } from "jsonwebtoken";
import { NextResponse, NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("Authorization")?.value;

  if (request.nextUrl.pathname.startsWith("/api/wishlist")) {
    try {
      const [bearer, accessToken] = token?.split(" ") || [];

      if (bearer !== "Bearer" || !accessToken) {
        throw { message: "Please login first", status: 401 };
      }

      const decoded = verify(accessToken, process.env.JWT_SECRET as string) as {
        userId: string;
      };

      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("X-User-Id", decoded.userId);

      return NextResponse.next({
        request: { headers: requestHeaders },
      });
    } catch (error) {
      return errorHandler(error);
    }
  }

  if (request.nextUrl.pathname.startsWith("/wishlist")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/api/wishlist/:path*", "/wishlist/:path*"],
};
