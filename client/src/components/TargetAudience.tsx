/**
 * Target Audience Section Component
 * Design: 2 Columns for different B2B user groups with images
 */

import { Building2, Users } from "lucide-react";

export default function TargetAudience() {
  return (
    <section className="section-padding bg-brand-offwhite">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink">
            Für wen ist das interessant?
          </h2>
          <p className="text-xl text-brand-steel max-w-2xl mx-auto mt-4">
            Für alle, die sich ein profitables Nebeneinkommen aufbauen möchten.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Column A: Selbständige & Freelancer */}
          <div className="bg-white rounded-[20px] overflow-hidden shadow-lg">
            {/* Image */}
            <div className="aspect-[16/9] overflow-hidden">
              <img 
                src="/images/laptop-lifestyle.jpg" 
                alt="Angestellter plant sein Nebeneinkommen am Laptop"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            <div className="p-8 lg:p-10">
              <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6">
                <Building2 size={28} className="text-brand-blue" />
              </div>

              <h3 className="text-2xl font-bold text-brand-ink mb-4">
                Angestellte & Berufstätige
              </h3>

              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5"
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
                  <span className="text-brand-carbon">
                    Baue dir ein zweites Standbein auf – neben deinem Hauptjob.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5"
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
                  <span className="text-brand-carbon">
                    Verdiene Geld mit deinem eigenen Online-Business.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5"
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
                  <span className="text-brand-carbon">
                    Werde finanziell unabhängig und erfülle dir deine Träume.
                  </span>
                </li>
              </ul>

              <p className="text-brand-blue font-semibold italic mb-6">
                „Dein Weg in die finanzielle Freiheit.“
              </p>

              <a
                href="#preis"
                className="inline-flex items-center gap-2 text-brand-blue font-medium hover:underline"
              >
                Starte jetzt dein Business
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Column B: KMUs */}
          <div className="bg-white rounded-[20px] overflow-hidden shadow-lg">
            {/* Image */}
            <div className="aspect-[16/9] overflow-hidden">
              <img 
                src="/images/work-from-anywhere.jpg" 
                alt="Student lernt, wie man Websites erstellt"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            <div className="p-8 lg:p-10">
              <div className="w-14 h-14 bg-brand-blue-deep/10 rounded-2xl flex items-center justify-center mb-6">
                <Users size={28} className="text-brand-blue-deep" />
              </div>

              <h3 className="text-2xl font-bold text-brand-ink mb-4">
                Studenten & Auszubildende
              </h3>

              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-brand-blue-deep flex-shrink-0 mt-0.5"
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
                  <span className="text-brand-carbon">
                    Starte dein eigenes Business – schon während des Studiums.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-brand-blue-deep flex-shrink-0 mt-0.5"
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
                  <span className="text-brand-carbon">
                    Lerne eine gefragte Fähigkeit und verdiene gutes Geld.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-brand-blue-deep flex-shrink-0 mt-0.5"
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
                  <span className="text-brand-carbon">
                    Baue dir ein Portfolio auf und starte deine Karriere.
                  </span>
                </li>
              </ul>

              <p className="text-brand-blue-deep font-semibold italic mb-6">
               „Die perfekte Grundlage für deine Zukunft.“"
              </p>

              <a
                href="#preis"
                className="inline-flex items-center gap-2 text-brand-blue-deep font-medium hover:underline"
              >
                Starte jetzt deine Karriere
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
