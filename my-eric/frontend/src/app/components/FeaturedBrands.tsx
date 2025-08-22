"use client";
import { motion } from "framer-motion";

const featuredProducts = [
  {
    id: 1,
    name: "Modern Chair",
    price: "$129",
    image: "https://image.architonic.com/pro2-3/20044923/a-chair-jr-6540-sunniva717-oak-v2-lacqueredoak-pro-b-arcit18.jpg",
  },
  {
    id: 2,
    name: "Wooden Table",
    price: "$249",
    image: "https://main-cdn.sbermegamarket.ru/big2/hlr-system/560/674/901/271/122/100063836047b0.jpg",
  },
  {
    id: 3,
    name: "Comfortable Sofa",
    price: "$499",
    image: "https://lvivmebli.com/upload/catalog/15800/15764/s_7574_1389125462_1.jpg",
  },
  {
    id: 4,
    name: "Stylish Lamp",
    price: "$79",
    image: "https://www.gramercy-home.ru/upload/iblock/011/nastolnaya-lampa-havering-qn-havering-tl-2.jpg",
  },
];

export default function FeaturedProducts() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-50 via-white to-purple-50 p-12 flex flex-col items-center">
      <h2 className="text-4xl font-extrabold text-purple-700 mb-12 tracking-wide">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl w-full">
        {featuredProducts.map(({ id, name, price, image }) => (
          <motion.div
            key={id}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(139,92,246,0.4)" }}
            className="bg-white rounded-3xl overflow-hidden cursor-pointer shadow-md transition-shadow duration-300"
          >
            <img
              src={image}
              alt={name}
              className="w-full h-64 object-cover rounded-t-3xl"
              loading="lazy"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">{name}</h3>
              <p className="text-lg font-bold text-purple-600">{price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
