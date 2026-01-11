"use client";
import React from "react";
import Image from "next/image";
import { ProductInterface } from "../interfaces/products.interface";
import HeartButton from "./HeartButton";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import Loading from "../Loading";
import { useState } from "react";
import ProductButton from "./ProductButton";

export default function ProductDetailscom({ data }: { data: ProductInterface }) {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div className="flex md:flex-nowrap flex-wrap items-center md:gap-20">
      <div className="md:w-1/3 w-full relative">
        <Image
          width={200}
          height={200}
          src={data.imageCover}
          alt={data.title}
          className="h-[300px] w-full object-cover"
        />
        
        <ul className="flex gap-5 justify-center my-10">
          {data.images.map((img) => (
            <li key={img}>
              <Image
                width={200}
                height={200}
                src={img}
                alt={data.title}
                className="h-[100px] w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
      <div className="md:w-2/3 w-full">
        <p className="my-2 font-bold text-green-500">{data.title}</p>
        <p>{data.description}</p>
        <div className="flex justify-between items-center">
          <div className="my-4">
            <p
              className={
                data.priceAfterDiscount ? "line-through text-green-500" : ""
              }
            >
              {data.price} EGP
            </p>
            {data.priceAfterDiscount ? <p>{data.priceAfterDiscount} EGP</p> : ""}
          </div>
          <p >
            {data.ratingsAverage} <i className="fas fa-star text-yellow-400 text-xl"></i><HeartButton productId={data._id} />

          </p>
        </div>
        <ProductButton id={data._id}></ProductButton>
      </div>
    </div>
  );
}
