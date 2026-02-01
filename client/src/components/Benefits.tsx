/**
 * Benefits Section Component
 * Design: Apple-Grid with 4 Cards + Stagger Animations - B2B/KMU fokussiert
 */

import { Sparkles, Settings, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Sparkles,
    title: "Hohe Gewinnspanne",
    description: "Erstelle hochwertige Websites für Kunden und erziele hohe Preise.",
    features: ["Hochpreisige Projekte", "Wenig Aufwand", "Hoher ROI"],
  },
  {
    icon: Settings,
    title: "Schneller Start",
    description: "Beginne in wenigen Stunden mit deinem ersten Kundenprojekt.",
    features: ["Keine Wartezeiten", "Direkt loslegen", "Schnelle Ergebnisse"],
  },
  {
    icon: Users,
    title: "Keine Vorkenntnisse nötig",
    description: "Du brauchst keine Programmier- oder Designkenntnisse.",
    features: ["Schritt-für-Schritt-Anleitung", "Für Anfänger geeignet", "Einfach zu lernen"],
  },
  {
    icon: Zap,
    title: "Skalierbares Business",
    description: "Baue ein nachhaltiges Nebeneinkommen auf.",
    features: ["Unbegrenzte Projekte", "Wachstumspotenzial", "Langfristiger Erfolg"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  },
};

export default function Benefits() {
  return (
    <section id="vorteile" className="section-padding bg-white">
      <div className="container">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-4">
            Dein profitables Neben-Business.
            <br />
            <span className="text-brand-blue">Mit minimalem Aufwand.</span>
          </h2>
          <p className="text-xl text-brand-steel max-w-2xl mx-auto mt-4">
            Für alle, die sich ein lukratives Nebeneinkommen aufbauen wollen.
          </p>
        </motion.div>

        {/* Benefits Grid with Stagger */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-brand-offwhite rounded-[20px] p-6 lg:p-8 transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Icon with Hover Animation */}
              <motion.div 
                className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-blue/20 transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <benefit.icon size={28} className="text-brand-blue" />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-brand-ink mb-3">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-brand-steel mb-4">{benefit.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {benefit.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-brand-carbon"
                  >
                    <svg
                      className="w-4 h-4 text-brand-blue flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
