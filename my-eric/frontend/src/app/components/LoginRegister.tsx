"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaGoogle } from "react-icons/fa";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  const inputVariant = {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 },
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Image */}
      <div className="hidden md:flex w-1/2 bg-gray-200">
        <img
          src="https://preview.colorlib.com/theme/bootstrap/login-form-07/images/undraw_remotely_2j6y.svg"
          alt="Illustration"
          className="object-cover w-full h-full"
        />
      </div>

      {/* Right Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8 bg-white relative">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">{isLogin ? "Sign In" : "Register"}</h2>
          <p className="mb-6 text-gray-600">
            Lorem ipsum dolor sit amet elit. Sapiente sit aut eos consectetur adipisicing.
          </p>

          <form className="space-y-4">
            {!isLogin && (
              <motion.div variants={inputVariant} whileHover="hover" whileTap="tap">
                <label className="block text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition"
                />
              </motion.div>
            )}

            <motion.div variants={inputVariant} whileHover="hover" whileTap="tap">
              <label className="block text-gray-700 mb-1">Username / Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition"
              />
            </motion.div>

            <motion.div variants={inputVariant} whileHover="hover" whileTap="tap">
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition"
              />
            </motion.div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between mb-4">
              <label className="flex items-center text-gray-700">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Forgot Password
              </a>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition shadow"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {isLogin ? "Log In" : "Register"}
            </motion.button>
          </form>

          {/* Social Login */}
          <p className="text-center text-gray-500 my-4">— or login with —</p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="p-3 rounded-full bg-blue-800 text-white hover:bg-blue-900 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-3 rounded-full bg-blue-400 text-white hover:bg-blue-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="p-3 rounded-full bg-red-600 text-white hover:bg-red-700 transition">
              <FaGoogle />
            </a>
          </div>

          {/* Toggle */}
          <p className="text-center mt-6 text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 hover:underline font-medium"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
