"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";

interface Product {
  name: string;
  description: string;
  price: number;
  discount?: number | null;
  image: string;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [isFav, setIsFav] = useState(false);

  return (
    <div className="relative max-w-sm rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300">
      {product.discount && (
        <span className="absolute top-3 left-3 bg-red-500 px-2 py-1 text-xs rounded-lg">
          -{product.discount}%
        </span>
      )}
      <button
        onClick={() => setIsFav(!isFav)}
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:scale-110 transition"
        aria-label={`Toggle favorite for ${product.name}`}
      >
        <Heart
          size={18}
          className={isFav ? "fill-red-500 stroke-red-500" : "stroke-gray-600"}
        />
      </button>
      <img
        className="w-full h-48 object-cover"
        src={product.image}
        alt={product.name}
      />
      <div className="px-5 py-4">
        <h3 className="font-bold text-lg mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <div>
            {product.discount ? (
              <>
                <span className="text-green-600 font-bold text-lg mr-2">
                  ${(
                    product.price -
                    (product.price * product.discount) / 100
                  ).toFixed(2)}
                </span>
                <span className="text-gray-400 text-sm line-through">
                  ${product.price}
                </span>
              </>
            ) : (
              <span className="text-green-600 font-bold text-lg">
                ${product.price}
              </span>
            )}
          </div>
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
