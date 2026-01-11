export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface CategoryDetails {
  _id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}
