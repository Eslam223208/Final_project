// src/apis/cart/remove-item.api.ts
import { getSession } from "next-auth/react";

export async function removeCartItem(productId: string) {
  const session = await getSession();
  const token = session?.accessToken;

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("failed to remove item");
  return res.json();
}
