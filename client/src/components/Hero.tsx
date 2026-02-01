/**
 * Hero Section Component
 * Design: Logo oben mit Animationen, Text darunter - B2B/KMU fokussiert
 */

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden bg-black"
    >
      <div className="container relative z-10">
        {/* Logo mit Scale-In Animation */}
        <motion.div 
          className="flex justify-center mb-10 md:mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.img 
            src="/images/logo-transparent.png" 
            alt="30secondtoSite Logo" 
            className="w-64 md:w-80 lg:w-96 h-auto"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Text darunter */}
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline mit Stagger Animation */}
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Dein Weg zum eigenen Online-Business.{" "}
            <motion.span 
              className="bg-gradient-to-r from-brand-blue to-[#5BA3E8] bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              10.000€/Monat im Nebenverdienst.
            </motion.span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Verdiene mit minimalem Aufwand mehrere tausend Euro im Monat. Wir zeigen dir, wie du in kürzester Zeit profitable Websites für Kunden erstellst – ganz ohne Vorkenntnisse.
          </motion.p>

          {/* CTA mit Animation */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.a 
              href="#preis" 
              className="btn-primary text-lg py-4 px-8"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Jetzt starten – 499 €
            </motion.a>
            <motion.a 
              href="#beispiele" 
              className="btn-white text-lg py-4 px-8"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Beispiele ansehen
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Animated Background Glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
}
