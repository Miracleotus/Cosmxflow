"use client";

import { motion } from "framer-motion";

export default function RefundPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Refund and Exchange Policy
        </h1>
        <p className="text-brand-gray text-sm mb-10">Effective Date: [Date]</p>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          We want you to love your Cosmxflow Beauty products. If you are not entirely satisfied, we are here to help.
        </p>
        <ul className="text-brand-gray text-lg leading-relaxed space-y-4 list-none">
          <li><strong className="text-white">30-Day Return Window:</strong> You have 30 days from the date of delivery to initiate a return or exchange.</li>
          <li><strong className="text-white">Condition of Items:</strong> To be eligible for a return, products must be gently used (less than 20% consumed) or unused and in their original packaging.</li>
          <li><strong className="text-white">Non-Refundable Items:</strong> Items marked as &quot;Final Sale&quot; or promotional bundles are not eligible for return.</li>
          <li><strong className="text-white">Process:</strong> To initiate a return, email hello@cosmxflowbeauty.com with your order number. Approved refunds are processed to the original payment method within 5–7 business days.</li>
        </ul>
      </motion.div>
    </main>
  );
}