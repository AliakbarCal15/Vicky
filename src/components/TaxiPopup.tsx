import { useState, useEffect } from "react";
import { Phone, X } from "lucide-react";

const PHONE = "+917024601594";

const TaxiPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/40 p-4 animate-fade-in">
      <div className="relative w-full max-w-sm rounded-2xl bg-background p-6 text-center shadow-2xl animate-scale-in">
        <button
          onClick={() => setShow(false)}
          className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mb-4 text-4xl">🚕</div>
        <h3 className="mb-2 text-xl font-bold text-foreground">Need a taxi now?</h3>
        <p className="mb-5 text-sm text-muted-foreground">Tap to call instantly for immediate pickup in Ujjain</p>
        <a
          href={`tel:${PHONE}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.02] active:scale-95"
        >
          <Phone className="h-5 w-5" />
          Call Now
        </a>
      </div>
    </div>
  );
};

export default TaxiPopup;
