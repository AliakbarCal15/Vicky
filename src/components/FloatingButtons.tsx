import { Phone, MessageCircle } from "lucide-react";

const PHONE = "+917024601594";
const WHATSAPP_URL = `https://wa.me/917024601594?text=${encodeURIComponent("Hi, I need a taxi in Ujjain")}`;

const FloatingButtons = () => {
  return (
    <>
      <a
        href={`tel:${PHONE}`}
        className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-call text-call-foreground shadow-lg cta-pulse float-bounce transition-transform hover:scale-110 active:scale-95"
        aria-label="Call now"
      >
        <Phone className="h-6 w-6" />
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg whatsapp-pulse float-bounce transition-transform hover:scale-110 active:scale-95"
        aria-label="WhatsApp now"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
};

export default FloatingButtons;
