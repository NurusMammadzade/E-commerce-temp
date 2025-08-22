"use client";
import { motion } from "framer-motion";

const discountProducts = [
  {
    id: 1,
    name: "Luxury Sofa",
    originalPrice: "$999",
    discountPrice: "$749",
    discountPercent: 25,
    image: "https://image.architonic.com/pro2-3/20044923/a-chair-jr-6540-sunniva717-oak-v2-lacqueredoak-pro-b-arcit18.jpg",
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

export default function DiscountSection() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-red-50 via-white to-red-50 p-12 flex flex-col items-center space-y-12">
      {/* Böyük Endirim Banneri */}

<motion.div
  className="relative w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl cursor-pointer flex items-center bg-red-600"
  initial={{ scale: 0.95, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.6 }}
  style={{ minHeight: 320 }}
>
  <img
    src="https://i.pinimg.com/originals/5b/ca/71/5bca7101ecfc645a4fbbf6f0d9f8effe.png"
    alt="Decorative Background"
    className="absolute inset-0 w-full h-full object-cover opacity-20"
    loading="lazy"
  />

  <div className="relative flex flex-col sm:flex-row items-center sm:items-start justify-between w-full px-12 sm:px-20 py-12 sm:py-0 z-10">
    <div className="max-w-lg text-white drop-shadow-lg">
      <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 tracking-wide">
        Super Sale!
      </h1>
      <p className="text-xl sm:text-2xl max-w-md mb-8">
        Enjoy up to <span className="font-bold">50% OFF</span> on selected furniture. Limited time offer!
      </p>
      <button className="bg-white text-red-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
        Shop Now
      </button>
    </div>

    <img
      src="https://avatars.mds.yandex.net/i?id=f8b2233b5f48e6c3efa40abbb3489e58_l-5333586-images-thumbs&n=13"
      alt="Sale Decor"
      className="hidden sm:block w-64 h-64 rounded-3xl object-cover shadow-xl"
      loading="lazy"
    />
  </div>
</motion.div>


      {/* Endirimdə olan məhsullar */}
      <div className="max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {discountProducts.map(
          ({ id, name, originalPrice, discountPrice, discountPercent, image }) => (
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
          )
        )}
      </div>
    </div>
  );
}
