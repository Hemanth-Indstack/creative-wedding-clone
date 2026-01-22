import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, stagger } from "../animations/variants";

const cards = [
  {
    title: "Invitations & Paper",
    image:
      "https://images.unsplash.com/photo-1523528283115-9bf9f2e0c55b",
  },
  {
    title: "Wedding Website",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
  },
  {
    title: "Custom Checklist",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
];

export default function CardsSection() {
  return (
    <section id="planning" className="py-24 bg-white">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6"
      >
        {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={i % 2 === 0 ? fadeLeft : fadeRight}
            className="relative h-[360px] overflow-hidden rounded-xl group"
          >
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover
                         transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/40" />

            <h3 className="absolute bottom-6 left-6 text-white text-xl">
              {card.title}
            </h3>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
