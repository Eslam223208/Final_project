"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getCategoryDetails, getSubcategoriesByCategory } from "../../../apis/categories/categories.api";
import { CategoryDetails, Subcategory } from "../../../interfaces/categories.interface";

export default function CategoryDetailPage() {
  const { id } = useParams();
  const [category, setCategory] = useState<CategoryDetails | null>(null);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!id || typeof id !== 'string') return;
      
      try {
        setLoading(true);
        setError(null);
        
        const [categoryData, subcategoriesData] = await Promise.all([
          getCategoryDetails(id),
          getSubcategoriesByCategory(id)
        ]);
        
        setCategory(categoryData);
        setSubcategories(subcategoriesData);
      } catch (error) {
        console.error("Error fetching category data:", error);
        setError("Failed to load category information");
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <i className='text-2xl fa-spin fa-spinner fa-solid'></i>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center py-8">
          <div className="text-xl text-red-500">{error || "Category not found"}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Category Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-contain rounded-lg"
              />
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {category.name}
                </h1>
              </div>
              {category.description && (
                <p className="text-gray-600 mb-2 mt-2">{category.description}</p>
              )}
              <p className="text-gray-600">
                {subcategories.length} {subcategories.length === 1 ? 'subcategory' : 'subcategories'} available
              </p>
            </div>
          </div>
        </div>

        {/* Subcategories Grid */}
        {subcategories.length > 0 ? (
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Subcategories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subcategories.map((subcategory) => (
                <Link
                  key={subcategory._id}
                  href={`/products?subcategory=${subcategory._id}`}
                  className="block"
                >
                  <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer p-6 text-center">
                    <p className="font-semibold text-gray-800 text-lg">{subcategory.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">No subcategories available for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
