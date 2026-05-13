"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Droplets, Palette, Video } from "lucide-react";
import { motion, Variants } from "framer-motion";

const categories = [
  {
    icon: <Droplets size={28} />,
    title: "Celestial Skincare",
    desc: "Nutrient-dense serums and moisturizers that prep your canvas.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Fluid-Wear Foundations",
    desc: "Weightless coverage that mimics the texture of natural skin.",
  },
  {
    icon: <Palette size={28} />,
    title: "Astral Pigments",
    desc: "A spectrum of high-shimmer and velvet-matte colors for eyes, lips, and cheeks.",
  },
  {
    icon: <Video size={28} />,
    title: "Bespoke Consultations",
    desc: "Virtual shade matching and routine planning with our lead aesthetic specialists.",
  },
];

const whyChooseUs = [
  { title: "Performance Without Compromise", desc: "Our formulas are rigorously tested to ensure long-wear results that withstand the demands of your day." },
  { title: "Clean & Ethical", desc: "We are strictly cruelty-free and prioritize sustainably sourced botanical ingredients over harsh synthetics." },
  { title: "Inclusive Radiance", desc: "Our shade ranges are meticulously developed to ensure every skin tone finds its perfect, light-reflecting match." },
];

const process = [
  { step: "1", title: "Ethical Sourcing", desc: "We partner with sustainable growers to harvest high-potency botanicals." },
  { step: "2", title: "Lab Innovation", desc: "Our chemists refine these ingredients, ensuring they remain stable and effective." },
  { step: "3", title: "Artful Design", desc: "Each product is housed in low-impact, luxury packaging designed to be as beautiful as it is functional." },
];

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer: Variants = {
  initial: { opacity: 0 },
  whileInView: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function HomePage() {
  return (
    <main className="bg-[#4A4E69] text-white font-body">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(ellipse at center, rgba(224, 191, 184, 0.12) 0%, transparent 70%)" }} />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-4xl">
            Radiance in Every Flow.
          </h1>
          <p className="text-brand-gray max-w-2xl text-lg mb-10 leading-relaxed">
            Discover a new dimension of beauty. Cosmxflow Beauty combines celestial-grade ingredients with earthly elegance to create high-performance cosmetics that move with you.
          </p>
          <Link
            href="/shop"
            className="bg-[#E0BFB8] text-[#4A4E69] px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-[#cdaaa3] transition-all inline-flex items-center gap-2 rounded-full"
          >
            Shop the Collection <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      {/* ABOUT SNIPPET */}
      <motion.section 
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        className="max-w-4xl mx-auto px-6 py-24 text-center"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          The Cosmxflow Philosophy
        </h2>
        <p className="text-brand-gray text-lg leading-relaxed">
          Beauty should never be static; it should be a fluid expression of your inner light. Founded on the principle of &quot;Celestial Flow,&quot; our brand bridges the gap between professional-grade results and skin-loving formulas. We believe that what you put on your skin should be as ethereal and pure as the stars that inspire us. Every product is curated to enhance your natural features without masking your identity.
        </p>
      </motion.section>

      {/* OUR SERVICES */}
      <section className="bg-[#907F9F]/20 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-6">
              Curated Cosmic Essentials
            </h2>
            <p className="text-brand-gray text-center mb-16 text-lg">
              Cosmxflow Beauty offers a comprehensive range of beauty solutions designed for the modern individual:
            </p>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((c) => (
              <motion.div
                variants={staggerItem}
                key={c.title}
              className="border border-white/10 p-6 hover:border-[#907F9F]/50 transition-all group rounded-2xl bg-white/2 hover:bg-white/5"
              >
              <div className="text-[#907F9F] mb-4 group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-brand-gray leading-relaxed text-sm">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h2 
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="font-display text-4xl font-bold text-center mb-16"
        >
        The <span className="text-[#907F9F]">Cosmxflow Advantage</span>
        </motion.h2>
        <motion.p
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="text-brand-gray text-center max-w-3xl mx-auto mb-16 text-lg"
        >
          We set a new standard for clean beauty by focusing on three core pillars:
        </motion.p>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8 text-center"
        >
          {whyChooseUs.map((item) => (
            <motion.div variants={staggerItem} key={item.title} className="flex flex-col items-center gap-4">
              <h3 className="font-display text-xl font-bold">{item.title}</h3>
              <p className="text-brand-gray text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#907F9F]/20 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="font-display text-4xl font-bold text-center mb-16"
          >
            From Concept to Constellation
          </motion.h2>
          <motion.p
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="text-brand-gray text-center mb-16 text-lg"
          >
            Our development process is a labor of love and science:
          </motion.p>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            {process.map((p) => (
              <motion.div variants={staggerItem} key={p.step} className="flex gap-8 items-start border-b border-white/10 pb-8">
                <span className="font-display text-5xl font-bold text-[#907F9F]/60 shrink-0">
                  {p.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-2">{p.title}</h3>
                  <p className="text-brand-gray leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <motion.section 
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        className="py-32 px-6 text-center"
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
          Step Into the Light.
        </h2>
        <p className="text-brand-gray max-w-xl mx-auto mb-10 text-lg">
          Join the Cosmxflow community and be the first to experience our seasonal drops and exclusive astral insights.
        </p>
        <Link
          href="/contact"
          className="bg-[#E0BFB8] text-[#4A4E69] px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-[#cdaaa3] transition-all inline-block rounded-full"
        >
          Sign Up for Radiant Updates
        </Link>
      </motion.section>

    </main>
  );
}