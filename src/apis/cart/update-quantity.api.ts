// src/apis/cart/update-quantity.api.ts
export async function updateCartQuantity(productId: string, quantity: number) {
  const res = await fetch("/api/cart/update-quantity", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update quantity");
  }

  return data;
}
