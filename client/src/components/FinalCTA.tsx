/**
 * Final CTA Section Component
 * Design: B2B/KMU fokussiert - Unabhängigkeit betonen
 */

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Dein Start in die finanzielle Freiheit.{" "}
            <motion.span 
              className="text-brand-blue"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Warte nicht länger.
            </motion.span>
          </motion.h2>

          {/* Subheadline */}
          <motion.p 
            className="text-xl text-brand-steel mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Starte jetzt dein eigenes Online-Business und verdiene tausende Euro im Monat – mit minimalem Zeitaufwand.
          </motion.p>

          {/* CTA Button */}
          <motion.a
            href="#preis"
            className="inline-flex items-center justify-center btn-primary text-lg py-4 px-10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(59, 130, 246, 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            Jetzt starten – 499 € einmalig
          </motion.a>

          {/* Trust Line */}
          <motion.p 
            className="text-brand-steel text-sm mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            Sofortzugang · Einmalzahlung · Lebenslanger Zugriff
          </motion.p>
        </div>
      </div>
    </section>
  );
}
