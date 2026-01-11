"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { handleproducts } from "../../apis/products/products.api";
import ProductItem from "../../components/ProductItem";

function ProductsContent() {
  const searchParams = useSearchParams();
  const subcategoryId = searchParams.get("subcategory");
  const [search, setSearch] = useState("");

  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["products", subcategoryId],
    queryFn: () => handleproducts(subcategoryId || undefined),
  });

  const filtered = products.filter((p: any) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <i className='text-2xl fa-spin fa-spinner fa-solid'></i>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-red-500">Error loading products</p>
    </div>
  );

  return (
    <div className="min-h-screen ">
      <div className="container mx-auto ">
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full max-w-2/3 px-4 py-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product: any) => (
            <ProductItem key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <i className='text-2xl fa-spin fa-spinner fa-solid'></i>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
