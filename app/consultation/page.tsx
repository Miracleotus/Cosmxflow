"use client";

import { motion } from "framer-motion";

export default function ConsultationsPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Find Your Signature Glow
        </h1>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          Not sure where to start? Our virtual studio offers one-on-one sessions with professional makeup artists who specialize in the Cosmxflow method.
        </p>
        
        <ul className="text-brand-gray text-lg leading-relaxed mb-12 space-y-4 list-disc list-inside">
          <li><strong className="text-white">Shade Matching:</strong> Guaranteed accuracy for your unique undertones.</li>
          <li><strong className="text-white">Routine Building:</strong> A customized skincare and makeup map tailored to your lifestyle.</li>
          <li><strong className="text-white">Technique Workshops:</strong> Learn how to apply our astral pigments for maximum impact.</li>
        </ul>
      </motion.div>
    </main>
  ); 
}