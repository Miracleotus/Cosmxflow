"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Our Story
        </h1>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          Cosmxflow Beauty began with a simple observation: the beauty industry was filled with products that felt heavy and disconnected. We wanted to create something that felt like a &quot;flow&quot;—a seamless transition from skincare to makeup that honors the natural rhythm of the skin.
        </p>
        
        <h2 className="font-display text-3xl font-bold mt-12 mb-6 text-[#907F9F]">Our Commitment</h2>
        <p className="text-brand-gray text-lg leading-relaxed mb-12">
          We are committed to transparency in our labeling and sustainability in our shipping. Every formula is curated with a &quot;clean-first&quot; mentality, excluding parabens, sulfates, and synthetic fragrances that often cause irritation. Our goal is to empower you to feel as radiant as a solar flare, with the grounded confidence of a moonlit night.
        </p>
      </motion.div>
    </main>
  );
}