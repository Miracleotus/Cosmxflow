"use client";

import { motion } from "framer-motion";

export default function ShippingPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Shipping and Delivery Information
        </h1>
        <p className="text-brand-gray text-sm mb-10">Effective Date: [Date]</p>
        <ul className="text-brand-gray text-lg leading-relaxed space-y-4 list-none">
          <li><strong className="text-white">Processing Time:</strong> All orders are processed within 1–2 business days, excluding weekends and holidays.</li>
          <li><strong className="text-white">Domestic Shipping:</strong> We offer standard shipping (3–5 business days) and expedited options (1–2 business days). Free standard shipping applies to all domestic orders over $50.</li>
          <li><strong className="text-white">International Shipping:</strong> We ship to select international destinations. Duties and taxes are the responsibility of the customer.</li>
          <li><strong className="text-white">Tracking:</strong> Once your order has shipped, you will receive an email with a tracking number. Please allow 48 hours for tracking information to become active.</li>
        </ul>
      </motion.div>
    </main>
  );
}