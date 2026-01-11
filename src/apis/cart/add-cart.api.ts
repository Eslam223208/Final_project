export async function addToCart(productId: string) {
  const res = await fetch("/api/cart/add-cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to add to cart");
  }

  return data;
}
