import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BrandCardProps {
  brand: {
    _id: string;
    name: string;
    image: string;
  };
}

export default function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link href={`/brands/${brand._id}`} className="block">
      <div className="border rounded-lg overflow-hidden shadow hover:shadow-[0_4px_20px_rgba(34,197,94,0.3)] transition-shadow duration-200 cursor-pointer">
        <Image
          src={brand.image}
          alt={brand.name}
          width={200}
          height={200}
          className="w-full h-[200px] object-cover"
        />
        <div className="p-4 text-center">
          <p className="font-bold text-green-500">{brand.name}</p>
        </div>
      </div>
    </Link>
  );
}
