import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const subcategory = searchParams.get("subcategory");

    const url = subcategory
      ? `${process.env.API}/products?subcategory=${subcategory}`
      : `${process.env.API}/products`;

    const res = await fetch(url, {
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      // Return empty array on error to prevent page crashes
      return NextResponse.json({ data: [] });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("PRODUCTS ERROR:", err);
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}