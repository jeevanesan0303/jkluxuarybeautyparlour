import { motion } from "motion/react";
import { Sparkles, Crown, Scissors, Palette, Wind, Heart, Droplet } from "lucide-react";

const services = [
  {
    icon: Crown,
    title: "Bridal Makeup",
    description: "Look radiant on your special day with our expert bridal makeup services",
    image: "https://images.unsplash.com/photo-1610047614301-13c63f00c032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    price: "From $299"
  },
  {
    icon: Palette,
    title: "Hair Coloring",
    description: "Transform your look with premium hair coloring by certified experts",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    price: "From $150"
  },
  {
    icon: Sparkles,
    title: "Facial Treatment",
    description: "Rejuvenate your skin with our luxury facial treatments and therapies",
    image: "https://images.unsplash.com/photo-1531646317777-0619c7c5d1d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    price: "From $120"
  },
  {
    icon: Wind,
    title: "Hair Spa",
    description: "Deep conditioning and nourishment for healthy, beautiful hair",
    image: "https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    price: "From $80"
  },
  {
    icon: Heart,
    title: "Nail Art",
    description: "Stunning nail designs with premium products and artistic precision",
    image: "https://images.unsplash.com/photo-1515709969750-23a5a6b47a5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    price: "From $50"
  },
  {
    icon: Droplet,
    title: "Skincare",
    description: "Personalized skincare solutions for glowing, healthy complexion",
    image: "https://images.unsplash.com/photo-1513122991877-4a5678e6d72f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    price: "From $95"
  }
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-gradient-to-b from-black via-[var(--luxury-black)] to-black overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--rose-gold)] rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--gold)] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md border border-[var(--rose-gold)]/30 rounded-full mb-6"
          >
            <Sparkles className="w-5 h-5 text-[var(--gold)]" />
            <span className="text-sm text-[var(--beige)] tracking-widest uppercase">Our Premium Services</span>
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              Signature
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
              Treatments
            </span>
          </h2>

          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Indulge in our curated selection of beauty services, designed to enhance
            your natural radiance with premium products and expert care
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Card Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)] rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500" />

              {/* Card */}
              <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl overflow-hidden border border-[var(--rose-gold)]/20 group-hover:border-[var(--rose-gold)]/50 transition-all duration-500 h-full">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                  {/* Icon */}
                  <div className="absolute top-6 left-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-[var(--rose-gold)] rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
                      <div className="relative bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-[var(--rose-gold)]/30">
                        <service.icon className="w-6 h-6 text-[var(--rose-gold-light)]" />
                      </div>
                    </div>
                  </div>

                  {/* Price Tag */}
                  <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-[var(--gold)]/30">
                    <span className="text-sm font-semibold text-[var(--gold)]">{service.price}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[var(--rose-gold-light)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/60 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Button */}
                  <button className="w-full py-3 bg-gradient-to-r from-[var(--rose-gold)]/10 to-[var(--gold)]/10 hover:from-[var(--rose-gold)]/20 hover:to-[var(--gold)]/20 border border-[var(--rose-gold)]/30 rounded-full font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-[var(--rose-gold)]/60">
                    <span>Learn More</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="relative px-12 py-5 overflow-hidden rounded-full group">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-glow)] to-[var(--rose-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 blur-2xl bg-[var(--rose-gold)] opacity-0 group-hover:opacity-50 transition-opacity" />
            <span className="relative z-10 font-bold text-white flex items-center gap-3 text-lg">
              <Scissors className="w-5 h-5" />
              View All Services & Packages
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
