import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Category } from '../interfaces/categories.interface';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/categories/${category._id}`} className="block">
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-[0_4px_20px_rgba(34,197,94,0.3)] transition-shadow duration-200 cursor-pointer">
        <Image
          src={category.image}
          alt={category.name}
          width={400}
          height={300}
          className="w-full h-64 object-cover"
        />
        <div className="p-6 text-center">
          <p className="font-semibold text-gray-800 text-lg">{category.name}</p>
        </div>
      </div>
    </Link>
  );
}
