/**
 * Mobile Sticky CTA Component
 * Design: Fixed bottom button for mobile conversion
 */

import { useState, useEffect } from "react";

export default function MobileStickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section (approx 500px)
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-brand-offwhite p-4 shadow-lg">
      <a
        href="#preis"
        className="block w-full btn-primary text-center py-3.5"
      >
        Jetzt starten – 499 €
      </a>
    </div>
  );
}
