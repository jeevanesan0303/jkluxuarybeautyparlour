import { motion } from "motion/react";
import { Sparkles, Star, Award } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1706629503650-cade709d15e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Luxury salon interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--rose-gold)]/10 via-transparent to-[var(--gold)]/10" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[var(--rose-gold)] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-[var(--rose-gold)]/30 rounded-full mb-6"
          >
            <Award className="w-4 h-4 text-[var(--gold)]" />
            <span className="text-sm text-[var(--beige)]">Award Winning Salon 2024</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              Where Beauty
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent animate-pulse">
              Meets Luxury
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-white/70 mb-8 max-w-lg leading-relaxed"
          >
            Experience the ultimate in beauty transformation with our expert stylists,
            premium products, and luxurious ambiance. Your journey to perfection starts here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <button className="relative px-10 py-4 overflow-hidden rounded-full group">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)]" />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-glow)] to-[var(--rose-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 blur-xl bg-[var(--rose-gold)] opacity-0 group-hover:opacity-50 transition-opacity" />
              <span className="relative z-10 font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Book Your Appointment
              </span>
            </button>

            <button className="px-10 py-4 bg-white/5 backdrop-blur-md border border-[var(--rose-gold)]/50 rounded-full font-semibold text-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
              <Star className="w-5 h-5 text-[var(--gold)]" />
              View Our Work
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-[var(--rose-gold)]/20"
          >
            <div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent">
                15+
              </h3>
              <p className="text-sm text-white/60 mt-1">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent">
                5000+
              </h3>
              <p className="text-sm text-white/60 mt-1">Happy Clients</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent">
                50+
              </h3>
              <p className="text-sm text-white/60 mt-1">Expert Stylists</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Model Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--rose-gold)]/20 via-[var(--gold)]/20 to-[var(--neon-glow)]/20 rounded-[3rem] blur-3xl" />

            {/* Main Image */}
            <div className="relative rounded-[2rem] overflow-hidden border-2 border-[var(--rose-gold)]/30 shadow-[0_20px_80px_rgba(183,110,121,0.3)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1596205521983-9c372fb3d4f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Beautiful model with professional makeup"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Floating Beauty Products */}
            <motion.div
              className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 backdrop-blur-xl rounded-3xl border border-[var(--rose-gold)]/30 p-4 shadow-[0_8px_32px_rgba(183,110,121,0.2)]"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1513122991877-4a5678e6d72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                alt="Luxury beauty products"
                className="w-full h-full object-cover rounded-2xl"
              />
            </motion.div>

            <motion.div
              className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/10 backdrop-blur-xl rounded-3xl border border-[var(--rose-gold)]/30 p-6 shadow-[0_8px_32px_rgba(183,110,121,0.2)]"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="text-center">
                <Star className="w-8 h-8 text-[var(--gold)] mx-auto mb-2" />
                <p className="text-3xl font-bold text-white">5.0</p>
                <p className="text-xs text-white/60 mt-1">Client Rating</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-[var(--rose-gold)]/50 rounded-full p-1">
          <motion.div
            className="w-1.5 h-1.5 bg-[var(--rose-gold)] rounded-full mx-auto"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
