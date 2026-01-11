export async function getWishlist() {
  try {
    const res = await fetch("/api/wishlist", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (!res.ok) {
      // Handle empty response or non-JSON response
      const text = await res.text();
      let errorData;
      try {
        errorData = text ? JSON.parse(text) : { message: "Failed to fetch wishlist" };
      } catch {
        errorData = { message: "Failed to fetch wishlist" };
      }
      throw new Error(errorData?.message || "Failed to fetch wishlist");
    }

    // Check if response has content
    const text = await res.text();
    if (!text || text.trim() === '') {
      return { data: [] };
    }

    try {
      const data = JSON.parse(text);
      return data;
    } catch (error) {
      // If parsing fails, return empty wishlist
      return { data: [] };
    }
  } catch (error: any) {
    // Return empty wishlist on error instead of throwing
    return { data: [], error: error.message };
  }
}
