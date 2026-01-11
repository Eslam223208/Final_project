"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProductInterface } from "../interfaces/products.interface";
import { useRouter } from "next/navigation";
import HeartButton from "./HeartButton";
import ProductButton from "./ProductButton";


interface ProductItemProps {
  product: ProductInterface;
  onAddToWishlist?: (product: ProductInterface) => void;
}

export default function ProductItem({ product, onAddToWishlist }: ProductItemProps) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();



  return (
    <div
      className="w-full cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-200">
        <div onClick={() => router.push(`/productdetails/${product._id}`)}>
          <Image
            src={product.imageCover}
            alt={product.title}
            width={200}
            height={200}
            className="w-full h-[250px] object-cover"
          />
          <div className="p-4">
            <p className="font-bold text-green-500 line-clamp-1">{product.title}</p>
            <p className="line-clamp-2 text-sm mt-1">{product.description}</p>

            <div className="flex justify-between items-center mt-3">
              <div>
                <p className={product.priceAfterDiscount ? "line-through text-green-500" : ""}>
                  {product.price} EGP
                </p>
                {product.priceAfterDiscount && <p>{product.priceAfterDiscount} EGP</p>}
              </div>
              <p>
                {product.ratingsAverage} <i className="fas fa-star text-yellow-400"></i>
              </p>
            </div>
          </div>
        </div>

        {/* Buttons section - hidden by default, shown on hover */}
        <div className={`px-4 pb-4 transition-opacity duration-200 ${hovered ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <div className="flex-1">
              <ProductButton id={product._id} />
            </div>
            <HeartButton productId={product._id} />
          </div>
        </div>
      </div>
    </div>
  );
}
