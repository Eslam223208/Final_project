// src/apis/cart/update-item.api.ts
import { getSession } from "next-auth/react";

export async function updateCartItem({
  productId,
  count,
}: {
  productId: string;
  count: number;
}) {
  const session = await getSession();
  const token = session?.accessToken;

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ count }),
    }
  );

  if (!res.ok) throw new Error("failed to update");
  return res.json();
}
