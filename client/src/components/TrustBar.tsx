/**
 * Trust Bar Component
 * Design: Clean horizontal bar with icons and stagger animation
 */

import { CreditCard, Zap, PlayCircle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

const trustItems = [
  { icon: CreditCard, label: "Einmalige Investition" },
  { icon: Zap, label: "Sofort starten" },
  { icon: PlayCircle, label: "Schritt-für-Schritt" },
  { icon: RefreshCw, label: "Lebenslanger Zugang" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4 }
  },
};

export default function TrustBar() {
  return (
    <section className="bg-brand-offwhite py-8 border-y border-brand-steel/10">
      <div className="container">
        <motion.div 
          className="flex flex-wrap justify-center gap-6 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 text-brand-carbon"
            >
              <motion.div
                whileHover={{ rotate: 10 }}
                transition={{ duration: 0.2 }}
              >
                <item.icon size={20} className="text-brand-blue" />
              </motion.div>
              <span className="text-sm font-medium">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
