import { Phone, MessageCircle } from "lucide-react";

export function MobileCallBar() {
  return (
    <>
      {/* Fixed bottom call bar — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-foreground/95 backdrop-blur border-t border-white/10 p-2 safe-area-inset-bottom">
        <a
          href="tel:+420000000000"
          className="flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-lg w-full text-base shadow-md"
        >
          <Phone size={20} />
          Zavolat nyní
        </a>
      </div>

      {/* WhatsApp floating widget — all screen sizes */}
      <a
        href="https://wa.me/420000000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Napsat na WhatsApp"
        className="fixed bottom-20 md:bottom-6 right-4 z-40 bg-[#25D366] hover:bg-[#20bd5a] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle size={28} />
      </a>
    </>
  );
}
