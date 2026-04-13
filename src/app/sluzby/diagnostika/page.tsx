import { ServicePageTemplate, ServiceFeature, PricingItem, FAQItem } from "@/components/templates/ServicePageTemplate";
import { Search, BrainCircuit, ShieldCheck, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diagnostika ZDARMA | SNAP Servis",
  description: "Zjistíme problém s vaším zařízením bez poplatku a sdělíme přesnou cenu. Opravit, nebo ne, je pak čistě na vás.",
};

export default function DiagnosticsPage() {
  const features: ServiceFeature[] = [
    { title: "Za vyšetření se neplatí", description: "Nepožadujeme u nás poplatek za to, že se technik na Váš přístroj odborně podívá.", icon: <Search size={24} /> },
    { title: "Zjištění vadné součástky", description: "Zavezeme Vás k jádru problému a přesně navrhneme náhradní díl.", icon: <BrainCircuit size={24} /> },
    { title: "Transparentnost bez rizika", description: "Do opravy se nepustíme, pokud s kalkulací nebudete 100% souhlasit.", icon: <ShieldCheck size={24} /> },
    { title: "Rychlý posudek", description: "Běžné závady odhalíme v průměru do 30 minut od převzetí na pobočce.", icon: <Zap size={24} /> },
  ];

  const pricing: PricingItem[] = [
    { label: "Očmuchání přístroje a zjištění vad", price: "ZDARMA" },
    { label: "Cenová kalkulace náhradního dílu", price: "ZDARMA" },
  ];

  const faqs: FAQItem[] = [
    { question: "Musím si to u vás pak i nechat opravit?", answer: "Vůbec ne. Diagnostika zůstává beze stopy závazku." },
  ];

  return (
    <ServicePageTemplate
      heroTitle="Zjistíme, kde je chyba."
      heroSubtitle="Bez poplatků."
      introductionTitle="Diagnostika bez rizika"
      introductionText="Rozumíme, že občas není jisté do mrtvoly elektroniky ještě něco investovat. Rozhodovat se budete až po zjištění reálné ceny od nás, a to zcela bezplatně."
      features={features}
      pricingTable={pricing}
      faqs={faqs}
      urgencyHeadline="Přijďte to k nám položit na stůl"
      urgencyText="Většinu času vám vyčleníme na počkání."
    />
  );
}
