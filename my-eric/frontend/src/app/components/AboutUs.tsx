"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, Company A",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    message:
      "Amazing service and excellent product quality! Highly recommend to everyone.",
  },
  {
    id: 2,
    name: "Michael Lee",
    role: "Marketing Manager, Company B",
    photo: "https://randomuser.me/api/portraits/men/43.jpg",
    message:
      "The team was professional and the delivery was super fast. Great experience overall.",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Designer, Company C",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    message:
      "Their attention to detail and customer support is unmatched. Will buy again!",
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);

  const nextTestimonial = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center p-12">
      <h2 className="text-4xl font-extrabold mb-12 text-indigo-700 tracking-wide">
        What Our Clients Say
      </h2>

      <div className="relative max-w-3xl w-full bg-white rounded-3xl shadow-lg p-10 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonials[index].id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <img
              src={testimonials[index].photo}
              alt={testimonials[index].name}
              className="mx-auto mb-6 w-24 h-24 rounded-full object-cover shadow-md"
              loading="lazy"
            />
            <p className="text-lg italic text-gray-700 mb-4">"{testimonials[index].message}"</p>
            <h3 className="text-xl font-semibold text-indigo-800">
              {testimonials[index].name}
            </h3>
            <p className="text-indigo-600">{testimonials[index].role}</p>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-8 flex gap-6">
          <button
            onClick={prevTestimonial}
            className="bg-indigo-600 text-white rounded-full p-3 hover:bg-indigo-700 transition"
            aria-label="Previous testimonial"
          >
            ‹
          </button>
          <button
            onClick={nextTestimonial}
            className="bg-indigo-600 text-white rounded-full p-3 hover:bg-indigo-700 transition"
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
