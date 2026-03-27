import React from "react";
import Image from "next/image";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
}

export default function ProductCard({ name, description, price, image }: ProductCardProps) {
  return (
    <div className="group glass-strong rounded-3xl p-6 flex flex-col items-center text-center hover:shadow-xl hover:shadow-coffee-300/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer">
      <div className="relative w-40 h-40 mb-4 rounded-2xl overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="160px"
        />
      </div>
      <h3 className="font-serif text-lg font-semibold text-coffee-900 mb-1">
        {name}
      </h3>
      <p className="text-coffee-500 text-xs leading-relaxed mb-4 max-w-[200px]">
        {description}
      </p>
      <span className="bg-coffee-800 text-cream-50 px-6 py-2 rounded-full text-sm font-semibold group-hover:bg-coffee-700 transition-colors">
        {price}
      </span>
    </div>
  );
}
