import Image from 'next/image';
import Link from 'next/link';
import { getCategories } from '../apis/categories/categories.api';
import { Category } from '../interfaces/categories.interface';

export default async function CategoriesSection() {
  try {
    const categories: Category[] = await getCategories();

    if (!categories || categories.length === 0) {
      return (
        <div className="text-center py-8">
          <p className="text-gray-500">Categories will be available soon.</p>
        </div>
      );
    }

    return (
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.slice(0, 12).map((category: Category) => (
            <Link
              key={category._id}
              href={`/categories/${category._id}`}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
            >
              <div className="relative h-24 md:h-32">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm md:text-base font-semibold text-center text-gray-800 group-hover:text-green-600 transition-colors">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching categories:', error);
    return (
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="text-center py-8">
          <p className="text-gray-500">Unable to load categories at the moment.</p>
        </div>
      </div>
    );
  }
}