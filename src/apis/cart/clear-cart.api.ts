export async function clearCart() {
  const res = await fetch("/api/cart/clear-all", {
    method: "DELETE",
    credentials: "include",
    cache: "no-store",
  });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to clear cart");
  }

  return data;
}
