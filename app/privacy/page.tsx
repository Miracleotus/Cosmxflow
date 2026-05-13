"use client";

import { motion } from "framer-motion";

export default function PrivacyPage() {
  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Privacy Policy
        </h1>
        <p className="text-brand-gray text-sm mb-10">Effective Date: [Date]</p>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          At Cosmxflow Beauty (cosmxflowbeauty.com), we respect your privacy and are committed to protecting your personal data.
        </p>
        <ul className="text-brand-gray text-lg leading-relaxed space-y-4 list-none">
          <li><strong className="text-white">Information We Collect:</strong> We collect personal information such as your name, email address, shipping address, and payment details when you make a purchase or sign up for our newsletter.</li>
          <li><strong className="text-white">How We Use Your Data:</strong> Your data is used to process transactions, deliver orders, and improve our product offerings. We do not sell or rent your personal information to third parties.</li>
          <li><strong className="text-white">Security:</strong> All transactions are processed through encrypted, PCI-compliant third-party gateways.</li>
          <li><strong className="text-white">Cookies:</strong> Our site uses cookies to enhance your shopping experience and remember items in your cart.</li>
        </ul>
      </motion.div>
    </main>
  );
}