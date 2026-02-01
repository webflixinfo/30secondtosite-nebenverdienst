/**
 * Testimonials Section Component
 * Design: 3 Testimonial Cards from businesses
 */

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Markus B.",
    role: "Angestellter",
    company: "aus München",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
    quote: "Ich hätte nie gedacht, dass ich neben meinem Vollzeitjob so einfach Geld verdienen kann. Ich habe nach zwei Wochen meinen ersten Kunden für 1.500 € gewonnen. Das hat mein Leben verändert.",
    rating: 5,
  },
  {
    name: "Laura S.",
    role: "Studentin",
    company: "aus Berlin",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face",
    quote: "Als Student war ich auf der Suche nach einem flexiblen Nebenjob. Jetzt verdiene ich mit dem Erstellen von Websites mehr als meine Freunde in ihren Werkstudentenjobs. Und das Beste: Ich kann arbeiten, wann und wo ich will.",
    rating: 5,
  },
  {
    name: "Julia K.",
    role: "Mutter & Teilzeit-Angestellte",
    company: "aus Hamburg",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "Ich bin alleinerziehende Mutter und wollte mir etwas dazuverdienen. Dank diesem Kurs kann ich mir meine Zeit frei einteilen und verdiene von zu Hause aus mehr als 2.000 € im Monat. Das ist für mich und meine Kinder eine riesige finanzielle Erleichterung.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Testimonials() {
  return (
    <section className="section-padding bg-brand-ink">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-blue font-medium mb-4"
          >
            Kundenstimmen
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
          >
            Das sagen unsere Teilnehmer
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-brand-steel max-w-2xl mx-auto mt-4"
          >
            Egal ob Angestellter, Student oder Elternteil – jeder kann sich ein profitables Nebeneinkommen aufbauen.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-brand-carbon/50 backdrop-blur-sm rounded-[20px] p-8 border border-white/10 hover:border-brand-blue/30 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 bg-brand-blue/20 rounded-xl flex items-center justify-center mb-6">
                <Quote size={24} className="text-brand-blue" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-brand-steel text-sm">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-brand-steel">
            Bereits über <span className="text-white font-semibold">1.000+ Teilnehmer</span> auf dem Weg in die finanzielle Freiheit
          </p>
        </motion.div>
      </div>
    </section>
  );
}
