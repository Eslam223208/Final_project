import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function POST(req: NextRequest) {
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

  // 3️⃣ اقرأ productId
  const { productId } = await req.json();

  // 4️⃣ ابعت للـ API الخارجي
  const res = await fetch(`${process.env.API}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token.accessToken, // ✅ التوكن الصح
    },
    body: JSON.stringify({ productId }),
  });

  const data = await res.json();

  // 5️⃣ رجّع الرد زي ما هو
  return NextResponse.json(data, { status: res.status });
}
