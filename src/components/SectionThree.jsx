import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function SectionThree() {
  return (
    <section
      id="process"
      className="bg-gradient-to-b from-rose to-sage py-24"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">
        
        {/* TEXT — LEFT → RIGHT */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white p-10 flex flex-col justify-center"
        >
          <h4 className="uppercase tracking-widest text-sm mb-3">
            Wedding Process
          </h4>
          <h2 className="text-3xl mb-4">
            Creative Photography
          </h2>
          <p className="text-gray-600">
            We work closely with planners and couples to design a photography
            timeline that feels natural, intentional, and stress-free. Every
            detail is considered to capture moments that matter.
          </p>
        </motion.div>

        {/* IMAGE — RIGHT → LEFT */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h-[520px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://png.pngtree.com/background/20250314/original/pngtree-vibrant-traditional-indian-wedding-ceremony-decorated-with-flowers-and-artifacts-picture-image_16319627.jpg)"
          }}
        />
      </div>
    </section>
  );
}
