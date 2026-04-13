import Link from "next/link";
import { CheckCircle, MessageCircle, Phone, ArrowRight } from "lucide-react";

export type ServiceFeature = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export type PricingItem = {
  label: string;
  price: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

interface ServicePageTemplateProps {
  heroTitle: string;
  heroSubtitle: string;
  introductionTitle: string;
  introductionText: string;
  features: ServiceFeature[];
  pricingTable: PricingItem[];
  faqs: FAQItem[];
  urgencyHeadline?: string;
  urgencyText?: string;
}

export function ServicePageTemplate({
  heroTitle,
  heroSubtitle,
  introductionTitle,
  introductionText,
  features,
  pricingTable,
  faqs,
  urgencyHeadline = "Nečekejte týden. Opravíme to ještě v den přijetí.",
  urgencyText = "Své zařízení máte zpět ve většině případů do 2 hodin.",
}: ServicePageTemplateProps) {
  return (
    <article className="pb-16 bg-slate-50">
      {/* Service Hero */}
      <header className="bg-background border-b border-slate-200 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-foreground mb-6">
            {heroTitle}
          </h1>
          <p className="text-xl text-foreground/70 mb-10 max-w-2xl mx-auto">
            {heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:+420000000000" 
              className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-transform shadow-md"
            >
              <Phone size={20} /> Zavolat nyní
            </a>
            <a 
              href="https://wa.me/420000000000" 
              className="bg-success hover:bg-success/90 text-white font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-transform shadow-md"
            >
              <MessageCircle size={20} /> Napsat na WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Intro and Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center md:text-left mb-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">{introductionTitle}</h2>
            <p className="text-lg text-foreground/70 max-w-3xl leading-relaxed">{introductionText}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex gap-4">
                <div className="text-primary mt-1 shrink-0">
                  {feature.icon ? feature.icon : <CheckCircle size={24} />}
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Module */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Přibližný ceník</h2>
            <p className="text-foreground/70">Přesnou cenu sdělíme po bezplatné diagnostice. Bez souhlasu nezačínáme.</p>
          </div>
          
          <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
            <div className="divide-y divide-slate-200">
              {pricingTable.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 sm:p-6 hover:bg-slate-100 transition-colors">
                  <span className="font-medium text-foreground">{item.label}</span>
                  <span className="font-bold text-primary">{item.price}</span>
                </div>
              ))}
            </div>
            <div className="bg-foreground text-white p-6 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="font-semibold text-center sm:text-left">Potřebujete přesnou kalkulaci na váš model?</span>
              <a href="tel:+420000000000" className="bg-primary hover:bg-primary/90 px-6 py-2 rounded-lg font-bold transition-colors shrink-0">
                Zjistit cenu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-12 text-center">Jak to probíhá?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center relative">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="font-bold text-lg mb-2">Přinesete zařízení</h3>
              <p className="text-foreground/70 text-sm">Doneste zařízení osobně, nebo nám zavolejte a dohodneme postup. Objednávka není nutná.</p>
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-slate-200" />
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="font-bold text-lg mb-2">Diagnostika zdarma</h3>
              <p className="text-foreground/70 text-sm">Zkontrolujeme zařízení a sdělíme vám přesnou cenu. Většinou do 30 minut.</p>
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-slate-200" />
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="font-bold text-lg mb-2">Oprava a předání</h3>
              <p className="text-foreground/70 text-sm">Opravíme, otestujeme a vrátíme vám zařízení jako nové. Se zárukou.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Callout */}
      <section className="bg-primary/10 py-12 border-y border-primary/20">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-primary mb-4">{urgencyHeadline}</h2>
          <p className="text-lg text-foreground/80 mb-8">{urgencyText}</p>
          <Link href="/kontakt" className="inline-flex bg-foreground hover:bg-foreground/90 text-white font-bold px-8 py-4 rounded-lg items-center justify-center gap-2 transition-all">
            Objednat opravu <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-8 text-center">Nejčastější dotazy</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group bg-white p-6 rounded-xl border border-slate-200 cursor-pointer marker:content-['']">
                  <summary className="font-bold text-lg flex justify-between items-center outline-none">
                    {faq.question}
                    <span className="transition group-open:rotate-180">
                      <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                    </span>
                  </summary>
                  <div className="text-foreground/70 mt-4 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
