import { motion } from "motion/react";
import { Sparkles, Check, Crown, Star, Zap } from "lucide-react";

const pricingPlans = [
  {
    name: "Essential Glow",
    icon: Star,
    price: "99",
    period: "per session",
    description: "Perfect for quick touch-ups and regular maintenance",
    features: [
      "Basic Facial Treatment",
      "Express Makeup",
      "Hair Wash & Blow Dry",
      "Eyebrow Shaping",
      "Basic Manicure",
      "Complimentary Beverage"
    ],
    popular: false,
    gradient: "from-white/10 to-white/5"
  },
  {
    name: "Luxury Package",
    icon: Crown,
    price: "299",
    period: "per session",
    description: "Our most popular choice for special occasions",
    features: [
      "Premium Facial Treatment",
      "Professional Makeup",
      "Hair Styling & Coloring",
      "Full Manicure & Pedicure",
      "Eyebrow & Lash Treatment",
      "Nail Art (Basic Design)",
      "Hair Spa Treatment",
      "Complimentary Refreshments",
      "Priority Booking"
    ],
    popular: true,
    gradient: "from-[var(--rose-gold)]/20 to-[var(--gold)]/20"
  },
  {
    name: "Bridal Bliss",
    icon: Zap,
    price: "899",
    period: "complete package",
    description: "Complete bridal transformation for your special day",
    features: [
      "Bridal Makeup (HD)",
      "Bridal Hair Styling",
      "Pre-Bridal Treatments (3 sessions)",
      "Skin Whitening Facial",
      "Full Body Spa",
      "Deluxe Manicure & Pedicure",
      "Premium Nail Art",
      "Mehendi Application",
      "Makeup Trial Session",
      "Touch-up Kit Included",
      "On-Location Service",
      "Personal Beauty Consultant"
    ],
    popular: false,
    gradient: "from-[var(--neon-glow)]/20 to-[var(--rose-gold)]/20"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-32 bg-gradient-to-b from-black via-[var(--luxury-black)] to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-40 left-10 w-96 h-96 bg-[var(--rose-gold)] rounded-full blur-[140px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[var(--gold)] rounded-full blur-[120px]" />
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
            <span className="text-sm text-[var(--beige)] tracking-widest uppercase">Pricing Plans</span>
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              Affordable
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
              Luxury
            </span>
          </h2>

          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Choose the perfect package that suits your beauty needs and budget
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative ${plan.popular ? 'md:-mt-8' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[var(--gold)] rounded-full blur-xl opacity-60" />
                    <div className="relative bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] px-6 py-2 rounded-full border border-[var(--gold)]/50">
                      <span className="text-sm font-bold text-white uppercase tracking-wider">Most Popular</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Glow Effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${plan.popular ? 'from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)] opacity-30' : 'from-[var(--rose-gold)]/50 to-[var(--gold)]/50 opacity-0 group-hover:opacity-20'} rounded-3xl blur-2xl transition-all duration-500`} />

              {/* Card */}
              <div className={`relative bg-gradient-to-br ${plan.gradient} backdrop-blur-xl rounded-3xl p-8 border ${plan.popular ? 'border-[var(--rose-gold)]/60' : 'border-[var(--rose-gold)]/20 group-hover:border-[var(--rose-gold)]/50'} transition-all duration-500 h-full flex flex-col`}>
                {/* Icon */}
                <div className="mb-6">
                  <div className="relative inline-block">
                    <div className={`absolute inset-0 ${plan.popular ? 'bg-[var(--gold)]' : 'bg-[var(--rose-gold)]'} rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity`} />
                    <div className={`relative ${plan.popular ? 'bg-gradient-to-br from-[var(--rose-gold)] to-[var(--gold)]' : 'bg-white/10'} backdrop-blur-md p-4 rounded-2xl border border-[var(--rose-gold)]/30`}>
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                {/* Plan Name */}
                <h3 className="text-3xl font-bold text-white mb-3">{plan.name}</h3>
                <p className="text-white/60 mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent">
                      ${plan.price}
                    </span>
                    <span className="text-white/50 text-sm">/ {plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex-grow mb-8">
                  <ul className="space-y-4">
                    {plan.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <div className={`mt-1 p-1 rounded-full ${plan.popular ? 'bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)]' : 'bg-white/10'}`}>
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white/80">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button className={`w-full py-4 rounded-full font-semibold text-white transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)] hover:shadow-[0_0_30px_rgba(183,110,121,0.5)]'
                    : 'bg-white/5 border border-[var(--rose-gold)]/30 hover:bg-white/10 hover:border-[var(--rose-gold)]/60'
                }`}>
                  {plan.popular ? 'Book This Package' : 'Get Started'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/50 mb-6">
            All packages can be customized to your specific needs. Contact us for personalized pricing.
          </p>
          <button className="relative px-10 py-4 overflow-hidden rounded-full group">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-glow)] to-[var(--rose-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 blur-xl bg-[var(--rose-gold)] opacity-0 group-hover:opacity-50 transition-opacity" />
            <span className="relative z-10 font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Request Custom Quote
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
