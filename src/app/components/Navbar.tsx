import { motion } from "motion/react";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    "Home",
    "Services",
    "Bridal Makeup",
    "Hair Styling",
    "Gallery",
    "Pricing",
    "Contact"
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto bg-black/20 backdrop-blur-2xl rounded-2xl border border-[var(--rose-gold)]/30 shadow-[0_8px_32px_rgba(183,110,121,0.15)]">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              <Sparkles className="w-8 h-8 text-[var(--rose-gold)]" />
              <div className="absolute inset-0 blur-xl bg-[var(--rose-gold)] opacity-50" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
                JK Beauty Parlour
              </h1>
              <p className="text-xs text-[var(--beige)] tracking-widest">LUXURY SALON</p>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm font-medium text-white/80 hover:text-[var(--rose-gold)] transition-colors relative group"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* Book Appointment Button */}
          <motion.button
            className="hidden lg:block relative px-8 py-3 overflow-hidden rounded-full group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)] opacity-100 group-hover:opacity-90 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-glow)] to-[var(--rose-gold)] opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            <span className="relative z-10 font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Book Appointment
            </span>
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden px-6 pb-6"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-white/80 hover:text-[var(--rose-gold)] transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="mt-4 px-8 py-3 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-full font-semibold text-white flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
