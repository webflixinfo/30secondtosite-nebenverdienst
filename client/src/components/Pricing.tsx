/**
 * Pricing Section Component
 * Design: B2B/KMU fokussiert - Nebenberuflich starten betonen
 */

import { Check, Shield, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedComponents";

const benefits = [
  "Einmalige Investition, lebenslanger Zugang",
  "Verdiene Geld mit unbegrenzt vielen Kundenprojekten",
  "Erstelle Websites, Landingpages und mehr",
  "Werde zum gefragten Webdesign-Experten",
];

export default function Pricing() {
  return (
    <section id="preis" className="section-padding bg-white">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-4">
              Einmal investieren.{" "}
              <span className="text-brand-blue">Monatlich kassieren.</span>
            </h2>
            <p className="text-xl text-brand-steel">
              Eine Investition, die sich schon mit dem ersten Kundenauftrag bezahlt macht.
            </p>
          </motion.div>

          {/* Pricing Card */}
          <motion.div 
            className="relative bg-gradient-to-br from-brand-ink to-brand-carbon rounded-[32px] p-8 md:p-12 text-center overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Animated Decorative Elements */}
            <motion.div 
              className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl"
              animate={{ 
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-48 h-48 bg-brand-blue-deep/10 rounded-full blur-3xl"
              animate={{ 
                x: [0, -15, 0],
                y: [0, 15, 0],
              }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="relative z-10">
              {/* Price with Counter Animation */}
              <motion.div 
                className="mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <span className="text-6xl md:text-8xl font-bold text-white">
                  <AnimatedCounter end={499} duration={1500} /> €
                </span>
                <span className="block text-white/60 text-lg mt-2">
                  einmalig · keine Folgekosten
                </span>
              </motion.div>

              {/* Subline */}
              <motion.p 
                className="text-white/80 text-lg mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Sofortzugang zu allen Inhalten, um dein eigenes Online-Business zu starten.
              </motion.p>

              {/* Benefits with Stagger */}
              <ul className="space-y-4 mb-10 text-left max-w-md mx-auto">
                {benefits.map((benefit, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <motion.div 
                      className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                    >
                      <Check size={14} className="text-white" />
                    </motion.div>
                    <span className="text-white">{benefit}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA with Pulse */}
              <motion.a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-deep text-white text-lg font-medium py-4 px-10 rounded-full transition-colors duration-300"
                whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                animate={{ 
                  boxShadow: [
                    "0 10px 25px rgba(59, 130, 246, 0.3)",
                    "0 10px 35px rgba(59, 130, 246, 0.5)",
                    "0 10px 25px rgba(59, 130, 246, 0.3)"
                  ]
                }}
                transition={{ 
                  boxShadow: { duration: 2, repeat: Infinity }
                }}
              >
                Jetzt dein Business starten
              </motion.a>

              {/* Under CTA */}
              <motion.div 
                className="flex items-center justify-center gap-4 mt-6 text-white/60 text-sm flex-wrap"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
              >
                <div className="flex items-center gap-1">
                  <Shield size={14} />
                  <span>Sicherer Checkout</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap size={14} />
                  <span>Sofortzugang</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={14} />
                  <span>Nebenberuflich starten</span>
                </div>
              </motion.div>

              {/* Disclaimer */}
              <p className="text-white/40 text-xs mt-6">
                Domain/Hosting können separat anfallen.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
