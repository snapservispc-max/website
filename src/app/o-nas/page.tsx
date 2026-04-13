import type { Metadata } from "next";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "O nás | SNAP Servis",
  description: "Specialisté na opravy elektroniky z Nového Boru. Záleží nám na transparentnosti, férových cenách a dokonalé péči o vaše zařízení.",
};

export default function AboutPage() {
  return (
    <div className="pb-16 bg-slate-50">
      <header className="bg-background border-b border-slate-200 py-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">Kdo jsme?</h1>
          <p className="text-xl text-foreground/70 mb-4 max-w-2xl mx-auto">Nezáleží nám jen na opravě. Záleží nám na tom, abyste odešli maximálně spokojení.</p>
        </div>
      </header>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed mb-12">
            <p>Jsme lokální servisní centrum působící v srdci Nového Boru. Za celou dobu našeho působení nám pod rukama prošlo více než 3 000 poškozených telefonů, notebooků a tichých komponent, které potřebovaly druhou šanci.</p>
            <p>Nevěříme v nesmyslné pálky za banální problémy ani ve skrývání informací před zákazníkem. Oprava s námi znamená <strong>přesnou cenu předem</strong>, bezplatnou diagnostiku, a 6 měsíců jistoty v podobě pevné záruky na naši práci.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-10">
            <div className="flex items-start gap-4">
              <CheckCircle size={28} className="text-primary shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl mb-1">Žádná call centra</h3>
                <p className="text-foreground/70">Mluvíte přímo s lidmi, kteří vaše zařízení drží v rukou a fyzicky na něm pracují.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle size={28} className="text-success shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-xl mb-1">Neplatíte za pokusy</h3>
                <p className="text-foreground/70">U složitých defektů s daty nebo mrtvých desek platíte <strong>jen při úspěchu</strong>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
