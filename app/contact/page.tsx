"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Reach Out to the Stars
        </h1>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          We value genuine connection and thoughtful responses over automated replies.
        </p>
        <div className="space-y-4 text-brand-gray text-lg leading-relaxed mb-12">
          <p><strong className="text-white">General Inquiries:</strong> hello@cosmxflowbeauty.com</p>
          <p><strong className="text-white">Support Hours:</strong> Monday – Friday, 9:00 AM – 5:00 PM EST.</p>
          <p><strong className="text-white">Response Time:</strong> Within one business day.</p>
          <p><strong className="text-white">Mailing Address:</strong> [Place]</p>
        </div>
      </motion.div>
    </main>
  );
}