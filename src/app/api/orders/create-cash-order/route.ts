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

    if (!cartId) {
      return NextResponse.json({ message: "Cart ID is required" }, { status: 400 });
    }

    const body = await req.json();
    const { shippingAddress } = body;

    if (!shippingAddress || !shippingAddress.details || !shippingAddress.phone || !shippingAddress.city) {
      return NextResponse.json({ message: "Shipping address with details, phone, and city is required" }, { status: 400 });
    }

    const res = await fetch(`${process.env.API}/orders/${cartId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token.accessToken,
      },
      body: JSON.stringify({ shippingAddress }),
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("CREATE CASH ORDER ERROR:", err);
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}