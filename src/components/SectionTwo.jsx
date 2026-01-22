import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function SectionTwo() {
  return (
    <section id="story" className="bg-gradient-to-b from-blush to-rose py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">

        {/* IMAGE — LEFT → RIGHT */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h-[520px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1519741497674-611481863552)"
          }}
        />

        {/* TEXT — RIGHT → LEFT */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white p-10 flex flex-col justify-center"
        >
          <h2 className="text-3xl mb-4">
            Let’s create something meaningful
          </h2>
          <p className="text-gray-600">
            Every wedding has a story. We document moments with a calm,
            intentional approach—focusing on emotion, light, and connection.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
