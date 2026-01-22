import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function SectionOne() {
  return (
    <section
      id="home"
      className="pt-32 bg-gradient-to-b from-gray-100 to-blush"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
        
        {/* TEXT — comes LEFT → RIGHT */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative h-[420px] bg-white flex items-center justify-center"
        >
          <h1 className="text-5xl md:text-6xl font-serif italic text-rose text-center leading-tight">
            Better<br />Together
          </h1>
        </motion.div>

        {/* IMAGE — comes RIGHT → LEFT */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h-[420px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://c1.wallpaperflare.com/preview/335/346/356/wedding-photo-beautiful-wedding-photo-picture-natural.jpg)"
          }}
        />
      </div>
    </section>
  );
}
