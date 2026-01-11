import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || !token.accessToken) {
      return NextResponse.json({ message: "Unauthenticated" }, { status: 401 });
    }

    // Try to get user orders - the API might filter by token automatically
    const res = await fetch(`${process.env.API}/orders`, {
      headers: {
        token: token.accessToken,
      },
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      // Return empty array instead of error for better UX
      return NextResponse.json({ data: [] });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("USER ORDERS ERROR:", err);
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}