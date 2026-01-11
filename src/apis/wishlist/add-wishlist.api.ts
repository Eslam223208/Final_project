export async function addToWishlist(productId: string) {
  const res = await fetch("/api/wishlist", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId }),
    credentials: "include",
    cache: "no-store",
  });

  // Read response text first
  const text = await res.text();
  let data;
  
  try {
    data = text ? JSON.parse(text) : {};
  } catch (parseError) {
    throw new Error("Invalid response from server");
  }

  if (!res.ok) {
    throw new Error(data?.message || data?.error || "Failed to add to wishlist");
  }

  return data;
}
