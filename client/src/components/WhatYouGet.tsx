/**
 * What You Get Section Component
 * Design: Comprehensive feature list - B2B/KMU fokussiert
 */

import { 
  Video, 
  Layout, 
  Palette, 
  RefreshCw, 
  CheckSquare, 
  FileText,
  Music,
  Database,
  Globe,
  Mail,
  Users,
  Play,
  Settings,
  Rocket,
  Smartphone
} from "lucide-react";

const coreFeatures = [
  {
    icon: Video,
    title: "Die richtige Positionierung, um hochpreisige Kunden zu gewinnen",
    description: "Wie du dein Gewerbe anmeldest und alles rechtlich absicherst",
  },
  {
    icon: Layout,
    title: "Kunden-Avatar: Finde deine ideale Zielgruppe",
    description: "Angebots-Erstellung: So verkaufst du deine ersten Websites",
  },
  {
    icon: Palette,
    title: "Preisgestaltung: Was du für deine Arbeit verlangen kannst",
    description: "Mindset & Motivation für deinen Erfolg",
  },
  {
    icon: RefreshCw,
    title: "Effiziente Workflows für maximale Profitabilität",
    description: "So managst du deine Zeit und Projekte",
  },
];

const advancedFeatures = [
  {
    icon: Play,
    title: "Das perfekte Setup: Tools, die du wirklich brauchst",
    description: "In 30 Sekunden zur fertigen Website-Struktur",
  },
  {
    icon: Music,
    title: "Design-Grundlagen: Gestalte Websites, die beeindrucken",
    description: "Texte, die verkaufen: Copywriting für Web-Projekte",
  },
  {
    icon: Database,
    title: "Bilder und Videos, die Emotionen wecken",
    description: "SEO-Basics: So werden deine Websites gefunden",
  },
  {
    icon: Globe,
    title: "Launch: Deine Website live schalten",
    description: "Alles über Domains, Hosting und E-Mail-Adressen",
  },
  {
    icon: Mail,
    title: "Kunden-Übergabe: So machst du deine Kunden glücklich",
    description: "Wartung & Pflege: Zusätzliches Einkommen generieren",
  },
  {
    icon: Smartphone,
    title: "Landingpages, die konvertieren",
    description: "Erstelle unwiderstehliche Verkaufsseiten",
  },
];

const bonusFeatures = [
  {
    icon: CheckSquare,
    title: "Akquise-Strategien: So findest du deine ersten Kunden",
    description: "Auch ohne Reichweite und Vorerfahrung",
  },
  {
    icon: FileText,
    title: "Verkaufsgespräche führen, die überzeugen",
    description: "Angebote schreiben und erfolgreich verhandeln",
  },
  {
    icon: Users,
    title: "Skalierung: Von 2.000€ zu 10.000€ im Monat",
    description: "So baust du dir ein nachhaltiges Business auf",
  },
];

export default function WhatYouGet() {
  return (
    <section id="inhalt" className="section-padding bg-white">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink mb-4">
              Dein komplettes Rüstzeug für ein profitables Online-Business.{" "}
              <span className="text-brand-blue">Alles, was du brauchst.</span>
            </h2>
            <p className="text-xl text-brand-steel">
              Lerne, wie du gefragte Websites erstellst und damit Geld verdienst. Von der Pike auf.
            </p>
          </div>

          {/* Core Features */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-brand-ink mb-6 flex items-center gap-2">
              <Rocket size={24} className="text-brand-blue" />
              Modul 1: Dein Business-Fundament
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {coreFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 bg-brand-offwhite rounded-[16px] transition-all duration-300 hover:shadow-lg hover:bg-white"
                >
                  <div className="w-11 h-11 bg-brand-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon size={22} className="text-brand-blue" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-brand-ink mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-brand-steel">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advanced Features */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-brand-ink mb-6 flex items-center gap-2">
              <Settings size={24} className="text-brand-blue" />
              Modul 2: Die Technik – Einfach erklärt
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {advancedFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 bg-gradient-to-br from-brand-offwhite to-white border border-brand-offwhite rounded-[16px] transition-all duration-300 hover:shadow-lg hover:border-brand-blue/20"
                >
                  <div className="w-11 h-11 bg-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon size={22} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-brand-ink mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-brand-steel">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bonus Features */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold text-brand-ink mb-6 flex items-center gap-2">
              <Users size={24} className="text-brand-blue" />
              Modul 3: Kunden & Wachstum
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {bonusFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 bg-brand-ink rounded-[16px] transition-all duration-300 hover:shadow-xl"
                >
                  <div className="w-11 h-11 bg-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon size={22} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-white mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-white/70">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight Box */}
          <div className="bg-gradient-to-r from-brand-blue to-[#4A9DE0] rounded-[20px] p-8 md:p-10 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Starte jetzt deine Reise in die finanzielle Freiheit.
            </h3>
            <p className="text-lg text-white/90 mb-6">
              Du lernst eine Fähigkeit, mit der du jederzeit und von überall auf der Welt Geld verdienen kannst. 
              Alles, was du brauchst, ist ein Laptop und eine Internetverbindung.
            </p>
            <p className="text-xl font-semibold">
              „Deine Abkürzung zum profitablen Online-Business.“
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
