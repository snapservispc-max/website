import { ServicePageTemplate, ServiceFeature, PricingItem, FAQItem } from "@/components/templates/ServicePageTemplate";
import { Laptop, Cpu, ThermometerSun, ShieldCheck, Keyboard, Monitor } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oprava Notebooků a PC | SNAP Servis Nový Bor",
  description: "Rychlý a spolehlivý servis počítačů a notebooků. Čištění od prachu, výměny baterií a SSD disků přímo v Novém Boru.",
};

export default function ComputerRepairPage() {
  const features: ServiceFeature[] = [
    { title: "Nespouštění a mrtvé počítače", description: "Základní deska, zdroj, nebo zkrat – odhalíme a na místě vyměníme nefunkční komponenty.", icon: <Cpu size={24} /> },
    { title: "Přehřívání, hučení a čištění", description: "Zanesené ventilátory a stará teplovodivá pasta zkracují životnost notebooku. Vyčistíme to.", icon: <ThermometerSun size={24} /> },
    { title: "Zrychlení staršího PC", description: "Výměna plotnového disku za bleskové SSD prodlouží počítači dech na další roky.", icon: <Laptop size={24} /> },
    { title: "Prasklé displeje u notebooků", description: "Výměna prasklých a flekatých matných i lesklých displejů pro oblíbené značky Lenovo, Asus, HP…", icon: <Monitor size={24} /> },
    { title: "Klávesnice s nefunkčními znaky", description: "Polili jste notebook, nefunguje mezerník? Dosadíme zcela novou českou klávesnici.", icon: <Keyboard size={24} /> },
    { title: "Odvirovávání, upgrady", description: "Optimalizujeme Windows 10/11 i macOS od zbytečného balastu.", icon: <ShieldCheck size={24} /> },
  ];

  const pricing: PricingItem[] = [
    { label: "Vyčištění od prachu a přepastování", price: "od 690 Kč" },
    { label: "Zrychlení PC montáží SSD Disku (bez ceny disku)", price: "od 490 Kč" },
    { label: "Čistá instalace Windows vč. ovladačů", price: "od 890 Kč" },
    { label: "Výměna displeje na notebooku (odborná práce)", price: "od 990 Kč" },
    { label: "Diagnostika", price: "ZDARMA" },
  ];

  const faqs: FAQItem[] = [
    { question: "Mám přinést k NTB i nabíječku?", answer: "Ano, pro zaručení přesné diagnostiky problému vždy doporučujeme přibalit i dodaný originální adaptér." },
    { question: "Zálohujete před reinstalací data?", answer: "Pokud je operační systém kompletně infikovaný, na všem se předem domluvíme. Z dokumentů a souborů umíme udělat lokální offline zálohu, kterou nahrajeme do vašeho nového systému zpět." },
  ];

  return (
    <ServicePageTemplate
      heroTitle="Notebook se nezapnul?"
      heroSubtitle="Modré smrti, hučící ventilátory, zavirované stanice nebo prasklé obrazovky – opravíme PC na 100%."
      introductionTitle="Spolehlivý počítač = produktivní den"
      introductionText="Ať už vaše digitální mašina utáhne kompletní architekonické CAD studio nebo obstarává základní domácí poštu, když náhle vypoví službu, čas plyne jinak. Každý model analyzujeme, od nejjednoduššího hardwaru po komplexní custom chlazené mašiny."
      features={features}
      pricingTable={pricing}
      faqs={faqs}
      urgencyHeadline="Nepřehazuje se vám na ploše reklama místo práce?"
      urgencyText="Notebooky zanešené a unavené opravíme nevídaně rychle, dohodněme čas údržby ještě dnes!"
    />
  );
}
