/**
 * Comparison Section Component
 * Design: Clean comparison table - B2B/KMU fokussiert
 */

import { Check, X, Clock, Settings, CreditCard, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

const comparisons = [
  {
    icon: Clock,
    aspect: "Startgeschwindigkeit",
    ours: "Innerhalb von Tagen",
    theirs: "Monate bis zum ersten Gehalt",
  },
  {
    icon: Settings,
    aspect: "Flexibilität",
    ours: "Arbeite, wann & wo du willst",
    theirs: "Feste Arbeitszeiten & Ort",
  },
  {
    icon: CreditCard,
    aspect: "Investition",
    ours: "Einmalig 499 €",
    theirs: "Geringer Stundenlohn",
  },
  {
    icon: TrendingUp,
    aspect: "Einkommenspotenzial",
    ours: "Unbegrenzt nach oben",
    theirs: "Nach oben gedeckelt",
  },
  {
    icon: Users,
    aspect: "Deine Zukunft",
    ours: "Du baust dein eigenes Imperium",
    theirs: "Du arbeitest für die Träume anderer",
  },
];

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.4 }
  },
};

export default function Comparison() {
  return (
    <section className="section-padding bg-brand-offwhite">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-4">
              Dein Weg in die finanzielle Freiheit
            </h2>
            <p className="text-xl text-brand-steel">
              Der Vergleich zeigt: Ein eigenes Online-Business ist der schnellste Weg, um deine Ziele zu erreichen.
            </p>
          </motion.div>

          {/* Comparison Table */}
          <motion.div 
            className="bg-white rounded-[20px] overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Table Header */}
            <motion.div 
              className="grid grid-cols-3 bg-brand-ink text-white p-4 md:p-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="font-semibold">Vergleich</div>
              <div className="font-semibold text-center text-brand-blue">
                Dein Online-Business
              </div>
              <div className="font-semibold text-center text-white/60">
                Traditioneller Nebenjob
              </div>
            </motion.div>

            {/* Table Rows with Stagger */}
            {comparisons.map((item, index) => (
              <motion.div
                key={index}
                variants={rowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`grid grid-cols-3 p-4 md:p-6 items-center ${
                  index % 2 === 0 ? "bg-white" : "bg-brand-offwhite/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <item.icon size={20} className="text-brand-blue flex-shrink-0" />
                  </motion.div>
                  <span className="text-brand-ink font-medium text-sm md:text-base">
                    {item.aspect}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                  >
                    <Check size={18} className="text-green-500" />
                  </motion.div>
                  <span className="text-brand-ink text-sm md:text-base">
                    {item.ours}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                  >
                    <X size={18} className="text-red-400" />
                  </motion.div>
                  <span className="text-brand-steel text-sm md:text-base">
                    {item.theirs}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Microcopy */}
          <motion.p 
            className="text-center text-brand-blue font-medium italic mt-12 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
           „Du bist nur eine Entscheidung von einem komplett neuen Leben entfernt.“
          </motion.p>
        </div>
      </div>
    </section>
  );
}
