import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// Remove from wishlist
export async function DELETE(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || !token.accessToken) {
      return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
    }
    const url = new URL(req.url);
    const productId = url.searchParams.get("productId");
    if (!productId) {
      return NextResponse.json({ message: "Product ID required" }, { status: 400 });
    }
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      method: "DELETE",
      headers: {
        token: token.accessToken,
      },
      cache: "no-store",
    });
    const text = await res.text();
    let data;

    try {
      data = text ? JSON.parse(text) : {};
    } catch (parseError) {
      return NextResponse.json({
        message: "Invalid response from server"
      }, { status: 500 });
    }

    if (!res.ok) {
      // Return the exact error message from the external API
      return NextResponse.json({
        message: data.message || data.error || "Failed to remove from wishlist"
      }, { status: res.status });
    }
    // Return success with message from API if available
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || "Internal server error" }, { status: 500 });
  }
}