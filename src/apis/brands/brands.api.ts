export async function getBrands() {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands`,
      {
        cache: "no-store",
      }
    );
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching brands:", error);
    return [];
  }
}

export async function getBrandDetails(id: string) {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      {
        cache: "no-store",
      }
    );
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching brand details:", error);
    return null;
  }
}

export async function getProductsByBrand(brandId: string) {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`,
      {
        cache: "no-store",
      }
    );
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching products by brand:", error);
    return [];
  }
}