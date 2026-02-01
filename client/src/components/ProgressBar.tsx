/**
 * Progress Bar Section Component
 * Design: B2B/KMU fokussiert - Einfachheit betonen
 */

import { Check, Play, Rocket, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedComponents";

const steps = [
  {
    icon: Play,
    title: "Kurs starten",
    description: "Einfache Video-Anleitungen",
    progress: 25,
  },
  {
    icon: Rocket,
    title: "Website erstellen",
    description: "Mit unseren Vorlagen",
    progress: 50,
  },
  {
    icon: Check,
    title: "Kunden gewinnen",
    description: "Mit bewährten Strategien",
    progress: 75,
  },
  {
    icon: Trophy,
    title: "Geld verdienen!",
    description: "Dein Nebeneinkommen",
    progress: 100,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.5 }
  },
};

export default function ProgressBar() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-4">
              So einfach startest du dein{" "}
              <span className="text-brand-blue">Online-Business</span>
            </h2>
            <p className="text-lg text-brand-steel">
              In nur <AnimatedCounter end={4} className="font-bold text-brand-blue" /> Schritten – zum ersten Nebeneinkommen
            </p>
          </motion.div>

          {/* Progress Bar Container */}
          <div className="relative">
            {/* Background Line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-brand-offwhite rounded-full hidden md:block" />
            
            {/* Animated Progress Line */}
            <motion.div 
              className="absolute top-8 left-0 h-1 bg-gradient-to-r from-brand-blue to-[#5BA3E8] rounded-full hidden md:block"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />

            {/* Steps with Stagger */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 relative"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {steps.map((step, index) => (
                <motion.div 
                  key={index} 
                  className="flex flex-col items-center text-center"
                  variants={stepVariants}
                >
                  {/* Step Circle with Pulse */}
                  <motion.div 
                    className="relative z-10 w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mb-4 shadow-lg shadow-brand-blue/30"
                    whileHover={{ scale: 1.1 }}
                    animate={index === 3 ? { 
                      boxShadow: [
                        "0 10px 25px rgba(59, 130, 246, 0.3)",
                        "0 10px 35px rgba(59, 130, 246, 0.5)",
                        "0 10px 25px rgba(59, 130, 246, 0.3)"
                      ]
                    } : {}}
                    transition={index === 3 ? { duration: 2, repeat: Infinity } : {}}
                  >
                    <step.icon size={28} className="text-white" />
                  </motion.div>

                  {/* Step Number Badge */}
                  <motion.div 
                    className="absolute -top-2 -right-2 w-6 h-6 bg-brand-ink text-white text-xs font-bold rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.2, type: "spring" }}
                  >
                    {index + 1}
                  </motion.div>

                  {/* Step Content */}
                  <h3 className="text-lg font-semibold text-brand-ink mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-brand-steel">
                    {step.description}
                  </p>

                  {/* Progress Percentage (Mobile) */}
                  <div className="mt-2 md:hidden">
                    <span className="text-xs font-medium text-brand-blue bg-brand-blue/10 px-2 py-1 rounded-full">
                      <AnimatedCounter end={step.progress} suffix="%" duration={1500} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Overall Progress Bar (Visual) */}
          <div className="mt-12 bg-brand-offwhite rounded-full p-1">
            <div className="relative h-4 bg-brand-offwhite rounded-full overflow-hidden">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-blue via-[#4A9DE0] to-[#5BA3E8] rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.3 }}
              />
              {/* Progress Markers */}
              <div className="absolute inset-0 flex justify-between px-2 items-center">
                {steps.map((_, index) => (
                  <motion.div 
                    key={index}
                    className="w-2 h-2 bg-white rounded-full shadow-sm"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.3 }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Completion Message */}
          <motion.div 
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            <p className="text-brand-steel mb-8">
              Auch ohne Vorkenntnisse kannst du sofort loslegen.
            </p>

            {/* CTA Button */}
            <motion.a
              href="#preis"
              className="inline-flex items-center gap-2 btn-primary text-lg px-8 py-4 shadow-lg shadow-brand-blue/30"
              whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Jetzt dein Business starten
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
