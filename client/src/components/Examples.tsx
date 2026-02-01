/**
 * Examples Section Component
 * Design: B2B/KMU fokussiert - Branchenbeispiele
 */

import { motion } from "framer-motion";

const examples = [
  {
    title: "Lokale Geschäfte & Restaurants",
    image: "https://i.imgur.com/I5AKHqR.png",
  },
  {
    title: "Coaches & Berater",
    image: "https://i.imgur.com/TlM2KHF.png",
  },
  {
    title: "Handwerker & Dienstleister",
    image: "https://i.imgur.com/gpFUrYF.png",
  },
  {
    title: "Immobilienmakler & Versicherungen",
    image: "https://i.imgur.com/YdZV9Xh.png",
  },
  {
    title: "Ärzte, Anwälte & Therapeuten",
    image: "https://i.imgur.com/fjczXOU.png",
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
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5 }
  },
};

export default function Examples() {
  return (
    <section id="beispiele" className="section-padding bg-brand-offwhite">
      <div className="container">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-4">
            Solche Websites wirst du für deine Kunden erstellen.
          </h2>
          <p className="text-xl text-brand-steel">
            Professionelle Websites für jede Branche – und du verdienst damit Geld.
          </p>
        </motion.div>

        {/* Examples Grid - Top Row */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {examples.slice(0, 3).map((example, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-white rounded-[20px] overflow-hidden shadow-lg"
            >
              {/* Image with Zoom Effect */}
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img 
                  src={example.image} 
                  alt={example.title}
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-brand-ink mb-2">
                  {example.title}
                </h3>
                <p className="text-sm text-brand-steel">
                  1.000€ – 3.000€ pro Projekt
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Row - 2 items centered */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {examples.slice(3, 5).map((example, index) => (
            <motion.div
              key={index + 3}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group bg-white rounded-[20px] overflow-hidden shadow-lg"
            >
              {/* Image with Zoom Effect */}
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img 
                  src={example.image} 
                  alt={example.title}
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-brand-ink mb-2">
                  {example.title}
                </h3>
                <p className="text-sm text-brand-steel">
                  1.000€ – 3.000€ pro Projekt
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Band */}
        <motion.div 
          className="bg-white rounded-[20px] p-8 md:p-12 text-center shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xl md:text-2xl text-brand-ink mb-6">
            Stell dir vor, du erstellst 3 solcher Websites im Monat...
          </p>
          <motion.a 
            href="#preis" 
            className="btn-primary text-lg py-4 px-8 inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Jetzt starten und Geld verdienen – 499 €
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
