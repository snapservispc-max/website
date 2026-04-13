import type { Metadata } from "next";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ceník Oprav SNAP – Telefony a Počítače",
  description: "Transparentní ceny předem, žádné skryté poplatky. Přibližné ceny nejčastějších oprav pro telefony a notebooky v Novém Boru.",
};

export default function PricingPage() {
  return (
    <div className="pb-16 bg-slate-50">
      <header className="bg-background border-b border-slate-200 py-16 md:py-24 text-center">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">Transparentní ceny oprav</h1>
          <p className="text-xl text-foreground/70 mb-10 max-w-2xl mx-auto">Přibližné ceny nejčastějších zásunů. Přesnou a konečnou kalkulaci vám vždy sdělíme osobně až po bezplatné diagnostice.</p>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 max-w-5xl py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Phones */}
        <div>
          <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
            <span className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center text-primary">📱</span> 
            Oprava Telefonů
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-100">
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna displeje (iPhone)</span><span className="text-primary font-bold">od 1 490 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna displeje (Samsung)</span><span className="text-primary font-bold">od 990 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna baterie (zahrnuje práci)</span><span className="text-primary font-bold">od 490 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Zasažení vodou / oxidace</span><span className="text-primary font-bold">od 790 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Nabíjecí konektor (výměna)</span><span className="text-primary font-bold">od 590 Kč</span>
              </div>
            </div>
            <div className="bg-slate-50 p-4 border-t border-slate-100 text-sm text-foreground/60 italic text-center">
              Cena se liší dle modelu - pro nejnovější modely se ptejte napřímo.
            </div>
          </div>
        </div>

        {/* PCs */}
        <div>
          <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
            <span className="bg-info/10 w-10 h-10 rounded-lg flex items-center justify-center text-info">💻</span> 
            Počítače a Notebooky
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-100">
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Přepastování a vyčištění chlazení</span><span className="text-primary font-bold">od 690 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna / Upgrade za SSD Disk</span><span className="text-primary font-bold">od 490 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Čistá reinstalace systému Windows (vč. zálohy okomentované)</span><span className="text-primary font-bold">od 890 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Odstranění malwaru a virů</span><span className="text-primary font-bold">od 690 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Výměna LCD Displeje (práce)</span><span className="text-primary font-bold">od 990 Kč</span>
              </div>
            </div>
          </div>
        </div>

        {/* Data Recovery */}
        <div className="md:col-span-2">
           <h2 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-3">
            <span className="bg-slate-100 w-10 h-10 rounded-lg flex items-center justify-center text-slate-700">💾</span> 
            Záchrana Dat
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm max-w-3xl mx-auto">
            <div className="divide-y divide-slate-100">
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Smazané soubory z funkčního média</span><span className="text-primary font-bold">od 990 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Fyzicky zničené či pálící se disky (Laboratoř)</span><span className="text-primary font-bold">od 4 990 Kč</span>
              </div>
              <div className="flex justify-between p-5 hover:bg-slate-50 transition-colors">
                <span className="font-medium">Vydolování dat ze spáleného telefonu</span><span className="text-primary font-bold">od 1 900 Kč</span>
              </div>
            </div>
            <div className="bg-success text-white p-5 text-center font-bold">
              Platíte POUZE při úspěšném zářízení záchrany! (No Fix - No Fee)
            </div>
          </div>
        </div>
      </div>

      <section className="bg-foreground py-12 border-y">
        <div className="container mx-auto px-4 max-w-4xl text-center text-white">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-4">Nenašli jste svůj problém?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">Nic se neděje. Přineste nám zařízení a my se na něj podíváme - zcela zdarma zjistíme závadu a ohodnotíme rentabilitu servisního úkonu.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link href="/kontakt" className="bg-primary hover:bg-primary/90 font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-transform">
                Domluvit schůzku <ArrowRight size={20} />
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
