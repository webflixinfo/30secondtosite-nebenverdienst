/**
 * FAQ Section Component
 * Design: Accordion style FAQ
 */

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Brauche ich Vorkenntnisse, um damit Geld zu verdienen?",
    answer:
      "Nein. Du wirst Schritt für Schritt geführt – ohne unnötigen Technikballast. Du lernst alles, was du brauchst, um für Kunden Websites zu erstellen.",
  },
  {
    question: "Wie schnell kann ich mein erstes Geld verdienen?",
    answer:
      "Du kannst innerhalb von wenigen Tagen dein erstes Kundenprojekt starten. Das System ist darauf ausgelegt, schnell Ergebnisse zu liefern.",
  },
  {
    question: "Welche Kosten kommen auf mich zu?",
    answer:
      "Neben der einmaligen Investition für den Kurs fallen für deine Kundenprojekte in der Regel nur geringe Kosten für Domain und Hosting an. Diese Kosten gibst du an deine Kunden weiter.",
  },
  {
    question: "Wie finde ich meine ersten Kunden?",
    answer:
      "Wir zeigen dir bewährte Strategien, wie du schnell und einfach deine ersten zahlenden Kunden findest – auch ohne große Reichweite.",
  },
  {
    question: "Wie viel kann ich im Monat dazuverdienen?",
    answer:
      "Unsere erfolgreichsten Teilnehmer verdienen mehrere tausend Euro im Monat – im Nebenverdienst. Dein Verdienst hängt von deinem Einsatz und der Anzahl deiner Projekte ab.",
  },
  {
    question: "Ist das ein Schneeballsystem?",
    answer:
      "Nein. Du erwirbst eine konkrete Fähigkeit – das Erstellen von Websites. Dein Einkommen generierst du durch den Verkauf dieser Dienstleistung an deine eigenen Kunden.",
  },
  {
    question: "Was lerne ich genau in diesem Kurs?",
    answer:
      "Du lernst, wie du professionelle Websites erstellst, Kunden gewinnst und deine Projekte erfolgreich abwickelst. Inklusive Video-Guides, Checklisten und Vorlagen.",
  },
  {
    question: "Bekomme ich persönliche Unterstützung?",
    answer: "Ja, du erhältst Zugang zu unserer exklusiven Community und kannst dich mit anderen Teilnehmern und unseren Experten austauschen.",
  },
  {
    question: "Ist der Zugang zeitlich begrenzt?",
    answer:
      "Nein, du erhältst lebenslangen Zugang zu allen Inhalten und zukünftigen Updates.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-brand-offwhite">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-ink">
              FAQ
            </h2>
          </div>

          {/* Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-[16px] px-6 border-none shadow-sm"
              >
                <AccordionTrigger className="text-left text-brand-ink font-medium hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-brand-steel pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
