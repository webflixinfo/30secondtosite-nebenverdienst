/**
 * How It Works Section Component
 * Design: 3 Steps with Timeline
 */

import { PlayCircle, Layout, Edit3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: PlayCircle,
    title: "Kurs starten",
    description: "Folge den einfachen Schritt-für-Schritt-Anleitungen.",
  },
  {
    number: "02",
    icon: Layout,
    title: "Erstelle die erste Website",
    description: "Nutze unsere Vorlagen, um in Rekordzeit Websites zu erstellen.",
  },
  {
    number: "03",
    icon: Edit3,
    title: "Geld verdienen",
    description: "Gewinne deinen ersten Kunden und erhalte deine erste Zahlung.",
  },
];

export default function HowItWorks() {
  return (
    <section id="so-gehts" className="section-padding bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-4">
            In 3 Schritten <span className="text-brand-blue">zum ersten Kunden.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line (Desktop) */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-brand-offwhite" />

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {/* Step Number */}
                <div className="relative z-10 w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-brand-blue to-brand-blue-deep rounded-2xl flex items-center justify-center shadow-lg">
                  <step.icon size={32} className="text-white" />
                </div>

                {/* Number Badge */}
                <div className="absolute top-0 right-1/2 translate-x-14 -translate-y-2 w-8 h-8 bg-brand-ink rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-brand-ink mb-3">
                  {step.title}
                </h3>
                <p className="text-brand-steel">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Microcopy */}
        <p className="text-center text-brand-blue font-medium italic mt-12 text-lg">
         „Der beste Zeitpunkt zu starten, war gestern. Der zweitbeste ist jetzt.“
        </p>
      </div>
    </section>
  );
}
