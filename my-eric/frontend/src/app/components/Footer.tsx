"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo və Qısa Təsvir */}
        <div>
          <h3 className="text-white text-2xl font-bold mb-4">Digitf</h3>
          <p className="text-gray-400 max-w-sm">
            Your one-stop online shop for trendy electronics, fashion, and home goods.
            Quality products at unbeatable prices.
          </p>
        </div>

        {/* Əlaqə Məlumatları */}
        <div>
          <h4 className="text-white text-xl font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-2 text-gray-400">
            <li>123 Main Street, Baku, Azerbaijan</li>
            <li>Phone: +994 50 123 4567</li>
            <li>Email: support@digitf.com</li>
            <li>Mon - Fri: 9:00 AM - 6:00 PM</li>
          </ul>
        </div>

        {/* Faydalı Linklər */}
        <div>
          <h4 className="text-white text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-white transition">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-white transition">About Us</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition">Contact</a>
            </li>
            <li>
              <a href="/shop" className="hover:text-white transition">Shop</a>
            </li>
          </ul>
        </div>

        {/* Sosial Media İkonları */}
        <div>
          <h4 className="text-white text-xl font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-gray-400">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Facebook"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54v-2.89h2.54v-2.205c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.466h-1.26c-1.243 0-1.63.771-1.63 1.562v1.872h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Twitter"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37 8.6 8.6 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9 12.15 12.15 0 01-8.83-4.48 4.28 4.28 0 001.32 5.72 4.23 4.23 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.2 4.28 4.28 0 01-1.93.07 4.28 4.28 0 004 2.98A8.6 8.6 0 012 19.54a12.14 12.14 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.19 0-.19 0-.39-.01-.58A8.7 8.7 0 0022.46 6z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
              aria-label="Instagram"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zm8.6 2.2a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Aşağı hissə */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm select-none">
        &copy; {new Date().getFullYear()} Digitf. All rights reserved.
      </div>
    </footer>
  );
}
