import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Často kladené dotazy (FAQ) | SNAP Servis",
  description: "Odpovědi na nejčastější dotazy ohledně našich servisních služeb, záruky, dopravy a postupů diagnostiky.",
};

const allFaqs = [
  { question: "Je diagnostika opravdu zadarmo?", answer: "Absolutně. Ať se jedná o jakýkoliv přístroj, za naši časovou dotaci na identifikování problému nezaplatíte ani korunu." },
  { question: "Jak dlouhá je záruka na opravu?", answer: "Poskytujeme 6 měsíční záruku na provedenou práci i dosazený náhradní díl (s výjimkou určitých specifických softwarových pádů)." },
  { question: "Mohu si vybrat originální nebo neoriginální díl?", answer: "Ano! V rámci rozpočtové kalkulace vám ukážeme možnosti – například u displejů lze zvolit buď certifikovaný 100% originál z distribuce značky, nebo kvalitní a testovanou druhovýrobu, která srazí cenovku." },
  { question: "Bojím se o citlivá data. Jak k nim přistupujete?", answer: "S nejvyšším standardem etiky a IT diskrétnosti. Do složek s fotografiemi nebo účetnictvím záměrně nechodíme, a pokud by oprava vyžadovala test zobrazení, jsme ochotni pracovat v testovacím hostovském režimu, nebo po odsouhlasené dohodě mlčenlivosti (NDA)." },
  { question: "Kolik času zabere průměrná oprava např. baterie nebo displeje na iPhone?", answer: "Ve většině případů dokážeme tyto banální zásahy vyřešit do 2 hodin od převzetí na pobočku – je však nutné si díl ideálně (ale ne nutně) telefonicky před-rezervovat ze skladu." },
  { question: "Odstraníte heslo z nalezného telefonu?", answer: "Ne. Hardwarové kódy a FRP zámky neshazujeme v případech, kdy si nejsme 100% jistí majitelem přístroje pro prevenci krádeží elektroniky." }
];

export default function FaqPage() {
  return (
    <div className="pb-16 bg-slate-50 min-h-screen">
      <header className="bg-background border-b border-slate-200 py-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">Nejčastější dotazy</h1>
          <p className="text-xl text-foreground/70 mb-4 max-w-2xl mx-auto">Vše co potřebujete vědět, než k nám zařízení odnesete.</p>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-4">
            {allFaqs.map((faq, idx) => (
              <details key={idx} className="group bg-white p-6 rounded-xl border border-slate-200 cursor-pointer shadow-sm marker:content-['']">
                <summary className="font-bold text-lg flex justify-between items-center outline-none">
                  {faq.question}
                  <span className="transition group-open:rotate-180 text-primary">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="text-foreground/70 mt-4 leading-relaxed pl-2 border-l-2 border-primary/20">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
