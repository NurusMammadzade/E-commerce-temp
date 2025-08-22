"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted data:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-white to-gray-100 flex items-center justify-center p-12">
      <div className="bg-white rounded-3xl shadow-xl max-w-7xl w-full flex flex-col md:flex-row overflow-hidden">
        {/* Sol tərəf - Form */}
        <div className="md:w-1/2 p-10">
          <h2 className="text-4xl font-extrabold mb-10 text-gray-800">Contact Us</h2>

          <form onSubmit={handleSubmit}>
            {submitted && (
              <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
                Thank you for your message! We will get back to you soon.
              </div>
            )}

            <label className="block mb-5">
              <span className="text-gray-700 font-semibold">Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                placeholder="Your full name"
              />
            </label>

            <label className="block mb-5">
              <span className="text-gray-700 font-semibold">Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                placeholder="your.email@example.com"
              />
            </label>

            <label className="block mb-6">
              <span className="text-gray-700 font-semibold">Message</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="mt-1 block w-full rounded-lg border border-gray-300 p-3 resize-none focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                placeholder="Write your message here..."
              ></textarea>
            </label>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Sağ tərəf - Xəritə */}
        <div className="md:w-1/2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.789282786334!2d49.84041261526313!3d40.37766817936706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307dba0db8a127%3A0xf5aa92a68d8c6a3a!2sBaku%2C%20Azerbaijan!5e0!3m2!1sen!2s!4v1689193431111!5m2!1sen!2s"
            width="100%"
            height="100%"
            className="h-full rounded-r-3xl"
            style={{ minHeight: "500px", border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Location Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
