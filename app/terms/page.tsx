"use client";

import { motion } from "framer-motion";

export default function TermsPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Terms of Service
        </h1>
        <p className="text-brand-gray text-sm mb-10">Effective Date: [Date]</p>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          By accessing cosmxflowbeauty.com and purchasing our products, you agree to be bound by these Terms and Conditions.
        </p>
        <ul className="text-brand-gray text-lg leading-relaxed space-y-4 list-none">
          <li><strong className="text-white">Intellectual Property:</strong> All content on this site, including logos, images, and text, is the exclusive property of Cosmxflow Beauty and is protected by copyright laws.</li>
          <li><strong className="text-white">Personal Use Only:</strong> Products are intended for personal use and may not be resold without express written permission.</li>
          <li><strong className="text-white">Product Accuracy:</strong> We strive to display colors and textures as accurately as possible; however, variations may occur due to monitor settings.</li>
          <li><strong className="text-white">Limitation of Liability:</strong> Cosmxflow Beauty is not liable for adverse reactions. Please perform a patch test before full application.</li>
        </ul>
      </motion.div>
    </main>
  );
}