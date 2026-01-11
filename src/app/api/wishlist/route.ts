import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// Add to wishlist
export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || !token.accessToken) {
      return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
    }
    const { productId } = await req.json();
    if (!productId) {
      return NextResponse.json({ message: "Product ID required" }, { status: 400 });
    }
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "POST",
      headers: {
        token: token.accessToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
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
        message: data.message || data.error || "Failed to add to wishlist" 
      }, { status: res.status });
    }
    // Return success with message from API if available
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || "Internal server error" }, { status: 500 });
  }
}

// Get wishlist
export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || !token.accessToken) {
      return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
    }
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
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
        message: data.message || data.error || "Failed to fetch wishlist" 
      }, { status: res.status });
    }

    // If no data or empty, return empty array
    if (!data || !data.data) {
      return NextResponse.json({ data: [] });
    }
    
    // Return success with message from API if available
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ message: error.message || "Internal server error" }, { status: 500 });
  }
}
