// src/apis/cart/remove-cart-item.api.ts
export async function removeCartItem(productId: string) {
  const res = await fetch(`/api/cart/remove-item?productId=${productId}`, {
    method: "DELETE",
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to remove item");
  }

  return data;
}
