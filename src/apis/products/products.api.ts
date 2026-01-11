export async function handleproducts(subcategory?: string) {
  try {
    const res = await fetch(`/api/products${subcategory ? `?subcategory=${subcategory}` : ""}`, {
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      return [];
    }

    return data.data || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}
