import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";

const transformations = [
  {
    before: "https://images.unsplash.com/photo-1709477542170-f11ee7d471a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    after: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    category: "Bridal Makeup"
  },
  {
    before: "https://images.unsplash.com/photo-1602910344008-22f323cc1817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    after: "https://images.unsplash.com/photo-1684868268327-7e5590bcfbd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    category: "Hair Transformation"
  },
  {
    before: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    after: "https://images.unsplash.com/photo-1596205521983-9c372fb3d4f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    category: "Makeup Artistry"
  }
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="gallery" className="relative py-32 bg-gradient-to-b from-black via-[var(--luxury-black)] to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-40 right-20 w-96 h-96 bg-[var(--neon-glow)] rounded-full blur-[150px]" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-[var(--rose-gold)] rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md border border-[var(--rose-gold)]/30 rounded-full mb-6"
          >
            <Sparkles className="w-5 h-5 text-[var(--gold)]" />
            <span className="text-sm text-[var(--beige)] tracking-widest uppercase">Transformation Gallery</span>
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              Before &
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
              After Magic
            </span>
          </h2>

          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Witness the stunning transformations achieved by our expert team
          </p>
        </motion.div>

        {/* Main Before/After Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-white/20 to-white/10 rounded-3xl blur-xl opacity-50" />
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 p-4">
                <div className="absolute top-8 left-8 z-10 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/30">
                  <span className="text-sm font-semibold text-white uppercase tracking-wider">Before</span>
                </div>
                <img
                  src={transformations[activeIndex].before}
                  alt="Before transformation"
                  className="w-full h-[500px] object-cover rounded-2xl"
                />
              </div>
            </div>

            {/* After */}
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-3xl blur-2xl opacity-60" />
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border-2 border-[var(--rose-gold)]/50 p-4">
                <div className="absolute top-8 left-8 z-10 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] px-6 py-3 rounded-full border border-[var(--rose-gold-light)]/50 shadow-[0_8px_32px_rgba(183,110,121,0.4)]">
                  <span className="text-sm font-semibold text-white uppercase tracking-wider">After</span>
                </div>
                <img
                  src={transformations[activeIndex].after}
                  alt="After transformation"
                  className="w-full h-[500px] object-cover rounded-2xl"
                />
                <div className="absolute top-8 right-8 z-10">
                  <div className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-[var(--gold)]/30">
                    <Sparkles className="w-6 h-6 text-[var(--gold)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Arrow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden md:block">
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] p-4 rounded-full shadow-[0_0_40px_rgba(183,110,121,0.6)]"
            >
              <ArrowRight className="w-8 h-8 text-white" />
            </motion.div>
          </div>

          {/* Category Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <span className="inline-block px-8 py-3 bg-white/5 backdrop-blur-md border border-[var(--rose-gold)]/30 rounded-full text-[var(--beige)] font-medium">
              {transformations[activeIndex].category}
            </span>
          </motion.div>
        </motion.div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center gap-4 mb-16">
          {transformations.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                activeIndex === index
                  ? 'border-[var(--rose-gold)] shadow-[0_0_20px_rgba(183,110,121,0.5)]'
                  : 'border-white/20 opacity-50 hover:opacity-100'
              }`}
            >
              <img
                src={item.after}
                alt={`Transformation ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.button>
          ))}
        </div>

        {/* Additional Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "https://images.unsplash.com/photo-1706629505300-168aa1604912?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
            "https://images.unsplash.com/photo-1761931403671-d020a14928d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
            "https://images.unsplash.com/photo-1613966802194-d46a163af70d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
            "https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
          ].map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity" />
              <div className="relative rounded-2xl overflow-hidden border border-white/10 group-hover:border-[var(--rose-gold)]/50 transition-all">
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4">
                    <Sparkles className="w-5 h-5 text-[var(--gold)]" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
