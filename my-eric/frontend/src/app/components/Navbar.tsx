"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

const menuItems = ["Home", "About", "Services", "Contact", "Products"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.classList.toggle("dark", savedTheme === "dark");

    const handleMouseMove = (e) => {
      if (e.clientY < 60) {
        setShowMenu(true);
      } else {
        setShowMenu(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.classList.toggle("dark", newTheme === "dark");
  };

  if (!mounted) return null;

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: showMenu ? 0 : -80 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full dark:hover:text-stone-400 hover:text-amber-900 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md z-50`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-indigo-600">MyLogo</div>

        {/* Menu */}
        <ul className="flex gap-6 items-center">
          {menuItems.map((item) =>
            item === "Products" ? (
              <li
                key={item}
                className="relative cursor-pointer"
                onMouseEnter={() => setActive(item)}
                onMouseLeave={() => setActive(item)}
              >
                {/* 🔗 Products səhifəsinə yönləndirmək üçün Link istifadə olunur */}
                <Link href="/products" className="hover:text-blue-400">
                  {item}
                </Link>

                {/* Alt menyu qalmaq istəyirsənsə */}
                {active === item && (
                  <ul className="absolute left-0 mt-2 w-40 bg-gray-800 rounded-lg shadow-lg">
                    <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                      MEN
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                      woMEN
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                      babY
                    </li>
                  </ul>
                )}
              </li>
            ) : (
              <motion.li
                key={item}
                onMouseEnter={() => setActive(item)}
                onMouseLeave={() => setActive("")}
                className="relative cursor-pointer overflow-hidden"
              >
                <motion.span
                  initial={false}
                  animate={{
                    y: active === item ? "-100%" : "0%",
                    rotateX: active === item ? 180 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
                <motion.span
                  className="absolute top-0 left-0 inline-block"
                  initial={false}
                  animate={{
                    y: active === item ? "0%" : "100%",
                    rotateX: active === item ? 0 : 180,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {item}
                </motion.span>
              </motion.li>
            )
          )}

          {/* Login/Register */}
          <li>
            <a
              href="/login"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
            >
              Login/Register
            </a>
          </li>

          {/* Dark/Light Toggle */}
          <li>
            <button
              onClick={toggleTheme}
              className="px-3 py-2 border rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {theme === "light" ? "🌞" : "🌙"}
            </button>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}
