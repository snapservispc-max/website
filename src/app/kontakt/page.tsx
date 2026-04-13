import type { Metadata } from "next";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Kontaktujte Nás | SNAP Servis",
  description: "Přineste nám zařízení na pobočku do Nového Boru. Rychlá oprava a diagnostika bez poplatku a objednání.",
};

export default function ContactPage() {
  return (
    <div className="pb-16 bg-slate-50">
      <header className="bg-background border-b border-slate-200 py-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">Jsme tu pro vás. Opravíme.</h1>
          <p className="text-xl text-foreground/70 mb-4 max-w-2xl mx-auto">S čímkoliv se potýkáte, zastavte se. Není nutné se objednávat předem.</p>
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-6xl py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Informace */}
          <div className="space-y-8">
            <h2 className="font-heading font-bold text-3xl">Pojďme se domluvit</h2>
            
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0"><MapPin size={24}/></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Kde nás najdete</h3>
                  <p className="text-foreground/70">Náměstí Míru 123 (Příklad)<br/>473 01 Nový Bor</p>
                  <p className="text-sm font-medium text-info mt-2">Parkování přímo před prodejnou.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0"><Clock size={24}/></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Otevírací doba</h3>
                  <div className="flex justify-between text-foreground/70 max-w-xs"><span>Pondělí - Pátek:</span> <span>9:00 - 18:00</span></div>
                  <div className="flex justify-between text-foreground/70 max-w-xs"><span>Sobota:</span> <span>9:00 - 13:00</span></div>
                  <div className="flex justify-between text-foreground/70 max-w-xs text-slate-400"><span>Neděle:</span> <span>Zavřeno</span></div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0"><Phone size={24}/></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Spojte se s námi</h3>
                  <a href="tel:+420000000000" className="block text-xl font-bold text-primary hover:text-primary/80 transition-colors">+420 XXX XXX XXX</a>
                  <p className="text-sm text-foreground/70 mt-1">Dostupní na telefonu po celou pracovní dobu.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-success/10 p-3 rounded-full text-success shrink-0"><MessageCircle size={24}/></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">WhatsApp</h3>
                  <a href="https://wa.me/420000000000" className="block text-foreground/70 hover:text-success transition-colors">Napište nám fotku problému přímo sem!</a>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10132.02!2d14.5544!3d50.7558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4709c2d1c5c0c7e1%3A0x400af0f6614e420!2sNov%C3%BD%20Bor!5e0!3m2!1scs!2scz!4v1"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SNAP Servis – Nový Bor na mapě"
              />
            </div>
          </div>

          {/* Formular */}
          <div>
            <h2 className="font-heading font-bold text-3xl mb-8">Napište nám, 100% odepíšeme</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
