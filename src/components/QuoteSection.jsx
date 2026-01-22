import React from "react";
import { motion } from "framer-motion";
import { fadeLeft } from "../animations/variants";

export default function QuoteSection() {
  return (
    <section
      className="bg-cover bg-center py-32"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1501901609772-df0848060b33)"
      }}
    >
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center bg-white/80 p-10"
      >
        <p className="italic text-lg">
          “Home is not a place. It’s a person.”
        </p>
        <p className="mt-4 tracking-widest text-sm">— PROPOSAL MOMENT</p>
      </motion.div>
    </section>
  );
}
