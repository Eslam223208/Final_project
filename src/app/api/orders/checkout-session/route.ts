import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || !token.accessToken) {
      return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const cartId = searchParams.get("cartId");
    const url = searchParams.get("url");

    if (!cartId || !url) {
      return NextResponse.json({ message: "Cart ID and success URL are required" }, { status: 400 });
    }

    const res = await fetch(`${process.env.API}/orders/checkout-session/${cartId}?url=${encodeURIComponent(url)}`, {
      method: "POST",
      headers: {
        token: token.accessToken,
      },
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("CHECKOUT SESSION ERROR:", err);
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}