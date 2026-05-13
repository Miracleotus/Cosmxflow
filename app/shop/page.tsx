"use client";

import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";

const products = [
  {
    id: "CF-FND-001",
    name: "Flawless Flow Liquid Foundation",
    shortDesc: "Lightweight, medium-to-full coverage foundation with a natural satin finish.",
    fullDesc: "Achieve a seamless, airbrushed complexion. Formulated with hyaluronic acid and vitamin E, this liquid foundation moves with your skin, blurring imperfections and lasting up to 16 hours without caking. Available in 40 inclusive shades.",
    price: 32.00,
    category: "Face",
  },
  {
    id: "CF-LIP-001",
    name: "Petal Soft Matte Lipstick",
    shortDesc: "Highly pigmented, non-drying matte lipstick in our signature pink shade.",
    fullDesc: "Swipe on bold, vibrant color that stays put. Our Petal Soft formula is infused with jojoba oil to keep lips hydrated while delivering a velvet-matte finish that won't feather or fade.",
    price: 18.50,
    category: "Lips",
  },
  {
    id: "CF-CNC-001",
    name: "Luminous Liquid Concealer",
    shortDesc: "Brightening concealer that hides dark circles and blemishes instantly.",
    fullDesc: "Wake up your eyes. This crease-proof, medium-coverage liquid concealer features a doe-foot applicator for precise placement, melting into the skin for a radiant, awake look.",
    price: 22.00,
    category: "Face",
  },
  {
    id: "CF-BLS-001",
    name: "Rose Petal Cream Blush",
    shortDesc: "A blendable, buildable cream blush for a natural, dewy flush.",
    fullDesc: "Melt this weightless tint into your cheeks for a youthful, healthy glow. Applies beautifully with fingers or a brush, leaving a sheer wash of color that sets to a skin-like finish.",
    price: 20.00,
    category: "Face",
  },
  {
    id: "CF-PRP-001",
    name: "Hydra-Prep Blurring Primer",
    shortDesc: "A silicone-free makeup primer that smooths pores and grips makeup.",
    fullDesc: "Create the perfect canvas. This cooling gel primer floods the skin with moisture while blurring texture, ensuring your foundation applies smoothly and lasts from morning to midnight.",
    price: 28.00,
    category: "Skincare & Prep",
  }
];

export default function ShopPage() {
  const { addToCart, openCart } = useCart() as any; 

  const handleAddToCart = (product: typeof products[0]) => {
    if (addToCart) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
      if (openCart) openCart();
    }
  };

  return (
    <main className="bg-[#4A4E69] text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight text-center">
          The Collection
        </h1>
        <p className="text-brand-gray text-lg leading-relaxed mb-16 text-center max-w-2xl mx-auto">
          Elevate your routine with our high-performance, skin-loving formulas.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="border border-white/10 p-6 rounded-2xl bg-white/2 hover:bg-white/5 transition-colors flex flex-col">
              <div className="text-xs font-bold text-[#E0BFB8] tracking-widest uppercase mb-2">
                {product.category}
              </div>
              <h2 className="font-display text-2xl font-bold mb-2">{product.name}</h2>
              <p className="text-brand-gray text-sm mb-4 grow">{product.shortDesc}</p>
              
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
                <span className="font-bold text-xl">${product.price.toFixed(2)}</span>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="bg-[#907F9F] hover:bg-[#7a6a87] text-white p-3 rounded-full transition-colors flex items-center justify-center"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}