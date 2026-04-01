import { Phone, MessageCircle, Car, MapPin, Clock } from "lucide-react";
import taxiLogo from "@/assets/taxi-logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import FloatingButtons from "@/components/FloatingButtons";
import TaxiPopup from "@/components/TaxiPopup";

const PHONE = "+917024601594";
const WHATSAPP_URL = `https://wa.me/917024601594?text=${encodeURIComponent("Hi, I need a taxi in Ujjain")}`;

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-2">
          <img src={taxiLogo} alt="Taxi Service Ujjain logo" width={40} height={40} className="h-10 w-10" />
          <span className="text-lg font-bold text-foreground">Taxi Service Ujjain</span>
        </div>
        <a
          href={`tel:${PHONE}`}
          className="flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">+91 70246 01594</span>
          <span className="sm:hidden">Call</span>
        </a>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative z-10 flex flex-col items-center px-4 py-20 text-center md:py-32">
          <h1 className="mb-4 max-w-lg text-4xl font-extrabold leading-tight text-background md:text-5xl lg:text-6xl">
            Instant Taxi Service in Ujjain
          </h1>
          <p className="mb-8 max-w-md text-lg text-background/80">
            Call or WhatsApp Now for Immediate Pickup
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 cta-pulse"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-8 py-4 text-lg font-bold text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 whatsapp-pulse"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* Trust Line */}
      <section className="bg-primary py-4 text-center">
        <p className="text-lg font-bold tracking-wide text-primary-foreground">
          Fast • Reliable • Available 24/7
        </p>
      </section>

      {/* Services */}
      <section className="px-4 py-16 md:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold text-foreground md:text-3xl">Our Services</h2>
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-3">
          {[
            { icon: Car, title: "Local Taxi", desc: "Quick rides across Ujjain city" },
            { icon: MapPin, title: "Outstation", desc: "Comfortable trips to nearby cities" },
            { icon: Clock, title: "Immediate Pickup", desc: "Available within minutes, anytime" },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-transform hover:scale-105"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-7 w-7 text-primary-foreground" style={{ color: "hsl(48 100% 35%)" }} />
              </div>
              <h3 className="mb-1 text-lg font-bold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted px-4 py-8 text-center">
        <img src={taxiLogo} alt="Taxi Service Ujjain" width={48} height={48} className="mx-auto mb-3 h-12 w-12" loading="lazy" />
        <p className="mb-3 text-lg font-bold text-foreground">Taxi Service Ujjain</p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            <Phone className="h-4 w-4" /> +91 70246 01594
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </a>
        </div>
<p className="mt-4 text-xs text-muted-foreground">
  © 2026 Taxi Service Ujjain. All rights reserved.
</p>

<p className="mt-2 text-xs text-muted-foreground">
  Developed by{" "}
  <a
    href="https://hussainiitservices.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="underline hover:text-primary"
  >
    Hussaini IT Services
  </a>
</p>
</footer>

      {/* Floating Buttons */}
      <FloatingButtons />

      {/* Auto Popup */}
      <TaxiPopup />
    </div>
  );
};

export default Index;
