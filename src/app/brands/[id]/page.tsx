"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ProductInterface } from "../../../interfaces/products.interface";
import ProductItem from "../../../components/ProductItem";
import { getBrandDetails, getProductsByBrand } from "../../../apis/brands/brands.api";

interface Brand {
  _id: string;
  name: string;
  image: string;
  slug: string;
}

export default function BrandDetailPage() {
  const { id } = useParams();
  const [brand, setBrand] = useState<Brand | null>(null);
  const [products, setProducts] = useState<ProductInterface[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!id || typeof id !== 'string') return;
      
      try {
        setLoading(true);
        setError(null);
        
        const [brandData, productsData] = await Promise.all([
          getBrandDetails(id),
          getProductsByBrand(id)
        ]);
        
        setBrand(brandData);
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching brand data:", error);
        setError("Failed to load brand information");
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

  if (error || !brand) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center py-8">
          <div className="text-xl text-red-500">{error || "Brand not found"}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Brand Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                className="object-contain rounded-lg"
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                {brand.name}
              </h1>
              <p className="text-gray-600">
                {products.length} {products.length === 1 ? 'product' : 'products'} available
              </p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductItem key={product._id} product={product} />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">No products available for this brand.</p>
          </div>
        )}
      </div>
    </div>
  );
}
