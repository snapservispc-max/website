# SNAP – Servis telefonů a PC

Moderní, konverzně optimalizovaný web pro lokální servis elektroniky v **Novém Boru, Česká republika**. Zaměřený na rychlé opravy telefonů, notebooků, záchranu dat a bezplatnou diagnostiku.

## Tech Stack

| Vrstva | Technologie |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Jazyk** | TypeScript |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Ikony** | [Lucide React](https://lucide.dev/) |
| **Formuláře** | [Formspree](https://formspree.io/) via `@formspree/react` |
| **Fonty** | Inter + Plus Jakarta Sans (Google Fonts, self-hosted přes `next/font`) |

## Struktura stránek

```
/                          → Domovská stránka (Hero, Trust Bar, Služby)
/sluzby                    → Přehled všech služeb
/sluzby/oprava-telefonu    → Oprava telefonů
/sluzby/oprava-notebooku-pc → Oprava notebooků a PC
/sluzby/zachrana-dat       → Záchrana dat
/sluzby/softwarove-problemy → Softwarové problémy
/sluzby/diagnostika        → Diagnostika ZDARMA
/cenik                     → Ceník oprav
/kontakt                   → Kontakt + formulář (Formspree)
/o-nas                     → O nás
/faq                       → Často kladené dotazy
```

## Rychlý start

### Prerekvizity

- [Node.js](https://nodejs.org/) 18+
- npm

### Instalace a spuštění

```bash
# Naklonovat repozitář
git clone <url-repozitare>
cd Antigravity_Projects

# Nainstalovat závislosti
npm install

# Spustit vývojový server
npm run dev
```

Otevřete [http://localhost:3000](http://localhost:3000) v prohlížeči.

### Další příkazy

| Příkaz | Popis |
|---|---|
| `npm run dev` | Spustí vývojový server (Turbopack) |
| `npm run build` | Vytvoří produkční sestavení |
| `npm start` | Spustí produkční server |
| `npm run lint` | Spustí ESLint kontrolu |

## Konfigurace prostředí

Vytvořte soubor `.env.local` v kořenovém adresáři projektu:

```env
# Formspree – ID vašeho formuláře
NEXT_PUBLIC_FORMSPREE_ID="mjgpwdvz"
```

> **Poznámka:** Soubor `.env.local` je zahrnut v `.gitignore` a nikdy by neměl být commitován do repozitáře.

## Architektura projektu

```
src/
├── app/                          # Next.js App Router stránky
│   ├── layout.tsx                # Hlavní layout (Header + Footer)
│   ├── page.tsx                  # Domovská stránka
│   ├── cenik/page.tsx
│   ├── kontakt/page.tsx
│   ├── o-nas/page.tsx
│   ├── faq/page.tsx
│   └── sluzby/
│       ├── page.tsx              # Přehled služeb
│       ├── oprava-telefonu/
│       ├── oprava-notebooku-pc/
│       ├── zachrana-dat/
│       ├── softwarove-problemy/
│       └── diagnostika/
├── components/
│   ├── layout/
│   │   ├── Header.tsx            # Sticky navigace s click-to-call
│   │   └── Footer.tsx            # Patička s kontakty a odkazy
│   ├── forms/
│   │   └── ContactForm.tsx       # Klientský formulář (Formspree)
│   └── templates/
│       └── ServicePageTemplate.tsx # Znovupoužitelná šablona služeb
```

### Klíčové designové principy

- **Modulární šablona služeb** – Všechny `/sluzby/*` stránky sdílejí `ServicePageTemplate`, který přijímá props pro nadpis, funkce, ceník a FAQ. Změna layoutu na jednom místě se projeví všude.
- **Server Components jako výchozí** – Pouze `ContactForm` používá `"use client"` direktivu. Vše ostatní jsou Server Components pro maximální SEO a výkon.
- **Barevná paleta** – Oranžová (`#F97316`) pro CTA, tmavě modrá (`#1A1A2E`) pro text, zelená (`#22C55E`) pro trust signály, modrá (`#3B82F6`) pro sekundární akcenty.

## Nasazení

Doporučené platformy: [Vercel](https://vercel.com/) nebo [Netlify](https://www.netlify.com/).

```bash
# Produkční build
npm run build

# Ověření lokálně
npm start
```

Na Vercelu stačí propojit Git repozitář – deploy probíhá automaticky při každém push.

## Strategie a obsah

Podrobná webová strategie, wireframy, copywriting a SEO plán jsou zdokumentovány v [`snap_website_strategy.md`](./snap_website_strategy.md).

## Licence

Soukromý projekt. Všechna práva vyhrazena.
