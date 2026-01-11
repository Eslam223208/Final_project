export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function GET(req: NextRequest) {
  try {
    // 1️⃣ خُد التوكن من الكوكيز (مش من client)
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    // 2️⃣ لو مش عامل لوجين
    if (!token || !token.accessToken) {
      return NextResponse.json(
        { message: "You are not logged in. Please login to get access" },
        { status: 401 }
      );
    }

    // Fetch cart data from external API
    const res = await fetch(`${process.env.API}/cart`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        token: token.accessToken, // ✅ التوكن الصح
      },
    });

    const cartData = await res.json();

    if (!res.ok) {
      return NextResponse.json(cartData, { status: res.status });
    }



    return NextResponse.json(cartData);
  } catch (err: any) {
    console.error("DECRYPT ERROR 👉", err);
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}
