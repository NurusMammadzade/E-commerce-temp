"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Discover The Latest Trends",
    subtitle: "Shop top-quality electronics, fashion, and more.",
    image: "https://i.pinimg.com/originals/da/4f/d4/da4fd450be46b2c055c1f22b881822d2.jpg",
  },
  {
    id: 2,
    title: "Upgrade Your Style",
    subtitle: "New arrivals with amazing discounts waiting for you.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    title: "Make Your Home Cozy",
    subtitle: "Furniture and decor to transform your living space.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  // Slaydlar 5 saniyədə bir dəyişir
  useEffect(() => {
    // Render olunduqdan 0.0001 saniyə sonra göstər
    const timeoutShow = setTimeout(() => setVisible(true), 1);

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeoutShow);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900 text-white">
      {/* Blur arxa fon */}
      <AnimatePresence mode="wait">
        {visible && (
          <motion.img
            key={slides[index].id + "-bg"}
            src={slides[index].image}
            alt="Background"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover filter blur-xl scale-110"
            loading="lazy"
          />
        )}
      </AnimatePresence>

      {/* Kontent */}
      <div className="container mx-auto px-8 relative z-20 flex flex-col md:flex-row items-center gap-12 max-w-7xl">
        {/* Soldakı mətni */}
        <div className="md:w-1/2 text-center md:text-left">
          <AnimatePresence mode="wait">
            {visible && (
              <motion.div
                key={slides[index].id + "-text"}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg mb-6">
                  {slides[index].title}
                </h1>
                <p className="text-lg md:text-xl max-w-md drop-shadow-md">
                  {slides[index].subtitle}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sağ tərəfdəki dinamik şəkil */}
        <div className="md:w-1/2 relative flex justify-center">
          <AnimatePresence mode="wait">
            {visible && (
              <motion.img
                key={slides[index].id + "-img"}
                src={slides[index].image}
                alt="Slide Image"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: [1, 1.05, 1],
                  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8 }}
                className="rounded-3xl shadow-2xl max-w-full max-h-[450px] object-cover"
                loading="lazy"
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}