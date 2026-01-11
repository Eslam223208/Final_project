import { CategoryDetails, Subcategory } from '../../interfaces/categories.interface';

export async function getCategories() {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`,
      {
        cache: "no-store",
      }
    );
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function getCategoryDetails(id: string): Promise<CategoryDetails | null> {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
      {
        cache: "no-store",
      }
    );
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching category details:", error);
    return null;
  }
}

export async function getSubcategoriesByCategory(categoryId: string): Promise<Subcategory[]> {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`,
      {
        cache: "no-store",
      }
    );
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching subcategories:", error);
    return [];
  }
}
