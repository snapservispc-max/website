import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBar } from "@/components/layout/MobileCallBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Oprava telefonů a PC Nový Bor | SNAP Servis – Rychle, Se Zárukou",
    template: "%s | SNAP Servis",
  },
  description: "Rychlá oprava telefonů, notebooků a záchrana dat v Novém Boru. Diagnostika zdarma, záruka 6 měsíců. Volejte +420 XXX XXX XXX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${inter.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "SNAP – Servis telefonů a PC",
              description: "Rychlá oprava telefonů, notebooků a záchrana dat v Novém Boru. Diagnostika zdarma, záruka 6 měsíců.",
              url: "https://snap-servis.cz",
              telephone: "+420000000000",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Náměstí Míru 123",
                addressLocality: "Nový Bor",
                postalCode: "473 01",
                addressCountry: "CZ",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "13:00",
                },
              ],
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "200",
              },
              priceRange: "Kč",
              image: "",
              sameAs: [],
            }),
          }}
        />
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
