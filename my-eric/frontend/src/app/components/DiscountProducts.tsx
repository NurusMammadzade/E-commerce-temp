"use client";
import { motion } from "framer-motion";

const discountProducts = [
  {
    id: 1,
    name: "Luxury Sofa",
    originalPrice: "$999",
    discountPrice: "$749",
    discountPercent: 25,
    image: "https://avatars.mds.yandex.net/i?id=4887180f5c72534e6c5ccc13ec3a78c6_l-4571989-images-thumbs&n=13",
  },
  {
    id: 2,
    name: "Classic Armchair",
    originalPrice: "$399",
    discountPrice: "$299",
    discountPercent: 25,
    image: "https://avatars.mds.yandex.net/i?id=fadd27ab7b3525e65e72d77ebddf10b3e8d2c6fc-5283999-images-thumbs&n=13",
  },
  {
    id: 3,
    name: "Modern Desk",
    originalPrice: "$499",
    discountPrice: "$349",
    discountPercent: 30,
    image: "https://i.pinimg.com/736x/31/e9/c1/31e9c197f7cf0d57cedfe54eb575e559.jpg",
  },
  {
    id: 4,
    name: "Decorative Lamp",
    originalPrice: "$129",
    discountPrice: "$89",
    discountPercent: 31,
    image: "https://li0.rightinthebox.com/images/640x640/201810/xkzhnm1540965436069.jpg",
  },
];

export default function DiscountProducts() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-red-50 via-white to-red-50 p-12 flex flex-col items-center">
      <h2 className="text-4xl font-extrabold text-red-700 mb-12 tracking-wide">
        Hot Discounts
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl w-full">
        {discountProducts.map(({ id, name, originalPrice, discountPrice, discountPercent, image }) => (
          <motion.div
            key={id}
            whileHover={{ scale: 1.06, boxShadow: "0 20px 35px rgba(239,68,68,0.5)" }}
            className="bg-white rounded-3xl overflow-hidden cursor-pointer shadow-md transition-shadow duration-300 relative"
          >
            {/* Discount badge */}
            <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full font-semibold text-sm shadow-lg z-10">
              -{discountPercent}%
            </div>

            <img
              src={image}
              alt={name}
              className="w-full h-64 object-cover rounded-t-3xl"
              loading="lazy"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">{name}</h3>
              <div className="flex justify-center items-center gap-3">
                <span className="text-lg font-bold text-red-600">{discountPrice}</span>
                <span className="text-gray-400 line-through">{originalPrice}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
