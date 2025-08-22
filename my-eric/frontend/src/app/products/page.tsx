"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
const products = [
  { id: 1, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "https://avatars.mds.yandex.net/get-direct/5146926/Y-BaaVt29zhoYsee5JdVCA/y900" },
  { id: 2, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "https://avatars.mds.yandex.net/i?id=bb5e5c729807e80af690bfbefb1eb9eb_l-5252183-images-thumbs&n=13" },
  { id: 3, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"https://img.joomcdn.net/c2c61e9a10e89df65ab07b6110b6ed59e898f85f_original.jpeg" },
  { id: 4, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"https://avatars.mds.yandex.net/i?id=de45864235b110207a428b509b300a1d_l-5246707-images-thumbs&n=13" },
  { id: 5, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 6, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 7, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 8, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 9, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 10, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 11, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 12, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 13, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 14, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 15, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 16, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 17, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 18, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 19, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 20, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 21, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 22, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 23, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 24, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 25, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 26, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 27, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 28, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 29, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 30, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 31, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 32, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 33, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 34, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 35, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 36, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 36, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 37, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 38, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 39, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 40, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 41, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 42, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 43, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 44, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 45, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 46, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 47, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 48, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 49, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 50, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 51, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 52, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 53, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 54, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 55, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 56, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 57, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 58, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 59, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 60, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 61, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 62, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 63, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 64, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 65, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 67, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 68, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 69, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 70, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 71, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 72, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 73, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 74, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 75, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 76, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 77, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 78, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 79, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 80, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 81, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 82, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 83, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 84, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 85, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 86, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 87, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 88, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 89, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 90, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 91, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 92, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 93, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 94, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 95, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
  { id: 96, name: "MacBook Pro", description: "Apple MacBook Pro M3, 16GB RAM", src:"" },
  { id: 97, name: "iPhone 15", description: "Apple iPhone 15 Pro Max, 256GB", src: "" },
  { id: 98, name: "Samsung S24", description: "Samsung Galaxy S24 Ultra, 512GB", src: "" },
  { id: 99, name: "Xiaomi 14", description: "Xiaomi 14, 12GB RAM, 256GB", src:"" },
];
export default function ProductPage() {
  const [selected, setSelected] = useState(products[0]);
  return (
    <div className="flex h-screen p-6 bg-gray-100">
      {/* Sol tərəf */}
      <div className="w-1/4 bg-white shadow-md rounded-2xl p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Məhsullar</h2>
        <ul className="space-y-2">
          {products.map((product) => (
            <motion.li
              key={product.id}
              onClick={() => setSelected(product)}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`cursor-pointer px-3 py-2 rounded-lg transition ${
                selected.id === product.id
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {product.name}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Sağ tərəf */}
      <div className="flex-1 ml-6 bg-white shadow-md rounded-2xl p-6 flex flex-col overflow-y-auto">
        {/* Seçilmiş məhsul */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <h2 className="text-2xl font-semibold">{selected.name}</h2>
            <p className="mt-2 mb-4 text-gray-600">{selected.description}</p>
            {selected.src && (
              <img src={selected.src} className="max-w-full h-auto rounded-lg shadow" />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bütün məhsullar grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="p-4 border rounded-lg shadow hover:shadow-md transition cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.15)" }}
              onClick={() => setSelected(product)}
            >
              <h4 className="font-semibold">{product.name}</h4>
              <p className="text-sm text-gray-500 mt-1">
                {product.description.slice(0, 40)}...
              </p>
              {product.src && (
                <img src={product.src} className="mt-2 w-full h-32 object-cover rounded" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}



