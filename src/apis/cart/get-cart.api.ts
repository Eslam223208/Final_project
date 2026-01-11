	
export async function getCart() {
  const res = await fetch("/api/cart/get-cart", {
    cache: "no-store",
    credentials: "include", // 🔥 الحل
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch cart");
  }

  return data;
}
