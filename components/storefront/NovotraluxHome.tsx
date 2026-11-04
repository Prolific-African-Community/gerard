"use client";

import React, { useEffect, useMemo, useState } from "react";

/* ------------------ Utils ------------------ */

type ClassValue = string | false | null | undefined;
const cn = (...classes: ClassValue[]) => classes.filter(Boolean).join(" ");

/* ------------------ Design tokens ------------------ */

const SECTION = "px-5 py-16 md:px-6 md:py-24";
const H2 =
  "text-4xl font-black uppercase tracking-[-0.055em] leading-[0.92] md:text-6xl";

/* ------------------ WhatsApp config ------------------ */

const WHATSAPP_NUMBER = "352691280494"; // Remplace par le vrai numéro NOVOTRALUX, sans + ni espaces

type QuoteServiceType =
  | "transport_europeen"
  | "ftl"
  | "ltl"
  | "express"
  | "stockage"
  | "cross_docking"
  | "transport_stockage";

const quoteServices: { id: QuoteServiceType; label: string }[] = [
  { id: "transport_europeen", label: "Transport routier européen" },
  { id: "ftl", label: "Lot complet / FTL" },
  { id: "ltl", label: "Lot partiel / LTL" },
  { id: "express", label: "Transport express" },
  { id: "stockage", label: "Stockage" },
  { id: "cross_docking", label: "Cross-docking" },
  { id: "transport_stockage", label: "Transport + Stockage" },
];

/* ------------------ Data ------------------ */

const navLinks = [
  ["Transport", "#transport"],
  ["Qui sommes-nous", "#about"],
  ["Solutions de stockage", "#sedx"],
  ["Contact", "#contact"],
] as const;

const services = [
  {
    title: "Transport européen",
    desc: "Lots complets, lots partiels, solutions express et transport dédié sur les principaux axes européens.",
    image: "/image111.png",
    tag: "Road Freight",
  },
  {
    title: "Affrètement réseau",
    desc: "Activation rapide de partenaires fiables pour absorber les pics d’activité, flux ponctuels et besoins urgents.",
    image: "/image2222.png",
    tag: "Capacity Network",
  },
  {
    title: "Stockage sécurisé",
    desc: "12 000 m² d’espace : stockage, parking poids lourds, cross-docking et préparation.",
    image: "/image3333.png",
    tag: "SED-X Hub",
  },
] as const;

type CapabilityType =
  | "ftl"
  | "ltl"
  | "express"
  | "storage"
  | "transit"
  | "fleet";

const capabilities: {
  title: string;
  desc: string;
  icon: CapabilityType;
}[] = [
  {
    title: "FTL",
    desc: "Transport en lot complet avec véhicule ou capacité dédiée.",
    icon: "ftl",
  },
  {
    title: "LTL",
    desc: "Lots partiels, groupage et optimisation volumes.",
    icon: "ltl",
  },
  {
    title: "Express",
    desc: "Flux urgents avec prise en charge prioritaire.",
    icon: "express",
  },
  {
    title: "Storage",
    desc: "Au volume, palettes, marchandises et véhicules.",
    icon: "storage",
  },
  {
    title: "Transit",
    desc: "Cross-docking, redistribution et passage hub.",
    icon: "transit",
  },
  {
    title: "Support",
    desc: "Parking, inspection, préparation et support opérationnel.",
    icon: "fleet",
  },
];

const sectors = [
  {
    title: "Industrie",
    desc: "Machines, palettes, pièces, matières et équipements.",
    image: "/industrie2.png",
  },
  {
    title: "Automobile",
    desc: "Véhicules, pièces, stockage, préparation et transit.",
    image: "/automobile2.png",
  },
  {
    title: "Construction",
    desc: "Matériaux, équipements chantier et approvisionnement.",
    image: "/construction2.png",
  },
  {
    title: "Import / Export",
    desc: "Réception, contrôle, stockage tampon et redistribution.",
    image: "/import2.png",
  },
] as const;

/* ------------------ Icons ------------------ */

function TruckIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M4 7H15L20 12V17H18.5M6 17H4V7M8.5 17H15.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="17" r="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="17" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function BuildingIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M4 20V8L12 4L20 8V20H4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 20V13H15V20" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M7.5 4.5L10 3L13 8L10.8 9.7C12 12.2 13.8 14 16.3 15.2L18 13L21 14.8L19.8 18C19.4 19.1 18.3 19.9 17.1 19.7C10.4 18.6 5.4 13.6 4.3 6.9C4.1 5.7 4.9 4.6 6 4.2L7.5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M4 6H20V18H4V6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4 7L12 13L20 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocationIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 21C12 21 19 14.8 19 8.8C19 5.1 15.9 2 12 2C8.1 2 5 5.1 5 8.8C5 14.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function DepartureIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M5 19L19 5M9 5H19V15"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrivalIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CargoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <rect x="5" y="5" width="14" height="14" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 10H19M5 14H19" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function CapabilityIcon({ type }: { type: CapabilityType }) {
  const cls = "h-6 w-6";

  switch (type) {
    case "ftl":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <path
            d="M3 7H14V15H3V7ZM14 10H18L21 13V15H14V10Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="17" r="2" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17" cy="17" r="2" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );

    case "ltl":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <rect x="4" y="5" width="6" height="6" stroke="currentColor" strokeWidth="1.9" />
          <rect x="14" y="5" width="6" height="6" stroke="currentColor" strokeWidth="1.9" />
          <rect x="9" y="13" width="6" height="6" stroke="currentColor" strokeWidth="1.9" />
          <path d="M7 11V13M17 11V13" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <path
            d="M4 12H14M14 12L10 8M14 12L10 16"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7H18L21 10V16H18"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="17" r="2" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17" cy="17" r="2" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );

    case "storage":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <path
            d="M4 10L12 5L20 10V20H4V10Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M8 20V14H16V20" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8 10H16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "transit":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M8 17C11 14 13 10 16 7"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M13 7H16V10"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "fleet":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none">
          <path
            d="M4 8H13V14H4V8ZM13 10H18L21 13V14H13V10Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="16.5" r="1.8" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17" cy="16.5" r="1.8" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M6 5H8M11 5H13M16 5H18"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
}

/* ------------------ Reusable form fields ------------------ */

function Field({
  icon,
  placeholder,
  type = "text",
  value,
  onChange,
}: {
  icon: React.ReactNode;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="group flex items-center gap-3 bg-[#F4F5F1] px-4 py-3 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-[#C8FF00]">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-white text-black transition group-focus-within:bg-[#C8FF00]">
        {icon}
      </span>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none border-0 bg-transparent text-sm font-black text-black outline-none ring-0 placeholder:text-zinc-500 focus:border-0 focus:outline-none focus:ring-0"
        placeholder={placeholder}
      />
    </label>
  );
}

function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [selectedServiceId, setSelectedServiceId] =
    useState<QuoteServiceType>("transport_europeen");
  const [goodsDetails, setGoodsDetails] = useState("");

  const selectedService = useMemo(() => {
    return quoteServices.find((service) => service.id === selectedServiceId);
  }, [selectedServiceId]);

  const isFormValid = useMemo(() => {
    if (!company.trim()) return false;
    if (!phone.trim() && !email.trim()) return false;

    if (
      selectedServiceId === "transport_europeen" ||
      selectedServiceId === "ftl" ||
      selectedServiceId === "ltl" ||
      selectedServiceId === "express" ||
      selectedServiceId === "transport_stockage"
    ) {
      return Boolean(departure.trim() && arrival.trim() && goodsDetails.trim());
    }

    if (selectedServiceId === "stockage" || selectedServiceId === "cross_docking") {
      return Boolean(goodsDetails.trim());
    }

    return true;
  }, [company, phone, email, departure, arrival, goodsDetails, selectedServiceId]);

  const buildWhatsAppMessage = () => {
    const serviceLabel = selectedService?.label ?? "Non renseigné";

    let detailsLines: string[] = [];

    switch (selectedServiceId) {
      case "transport_europeen":
      case "ftl":
      case "ltl":
      case "express":
        detailsLines = [
          `Départ : ${departure || "Non renseigné"}`,
          `Arrivée : ${arrival || "Non renseigné"}`,
          `Marchandise / contraintes : ${goodsDetails || "Non renseigné"}`,
        ];
        break;

      case "stockage":
        detailsLines = [
          `Type de stockage : ${serviceLabel}`,
          `Marchandise / volume / durée : ${goodsDetails || "Non renseigné"}`,
        ];
        break;

      case "cross_docking":
        detailsLines = [
          `Besoin : Cross-docking / transit`,
          `Départ / origine : ${departure || "Non renseigné"}`,
          `Destination / zone : ${arrival || "Non renseigné"}`,
          `Marchandise / contraintes : ${goodsDetails || "Non renseigné"}`,
        ];
        break;

      case "transport_stockage":
        detailsLines = [
          `Départ : ${departure || "Non renseigné"}`,
          `Arrivée : ${arrival || "Non renseigné"}`,
          `Besoin : Transport + stockage`,
          `Marchandise / volume / durée : ${goodsDetails || "Non renseigné"}`,
        ];
        break;

      default:
        detailsLines = [`Détails : ${goodsDetails || "Non renseigné"}`];
    }

    return [
      "Nouvelle demande NOVOTRALUX",
      "",
      `Service : ${serviceLabel}`,
      "",
      "Détails opérationnels :",
      ...detailsLines,
      "",
      "Client :",
      `Nom / Société : ${company || "Non renseigné"}`,
      `Téléphone : ${phone || "Non renseigné"}`,
      `Email : ${email || "Non renseigné"}`,
      "",
      "Message :",
      "Merci de me recontacter pour établir un devis.",
    ]
      .join("\n")
      .trim();
  };

  const handleWhatsApp = () => {
    if (!isFormValid) return;

    const message = encodeURIComponent(buildWhatsAppMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <form className={cn(compact ? "mt-6 space-y-3" : "mt-7 space-y-3")}>
      <Field
        icon={<BuildingIcon />}
        placeholder="Société"
        value={company}
        onChange={setCompany}
      />

      <Field
        icon={<PhoneIcon />}
        placeholder="Téléphone"
        type="tel"
        value={phone}
        onChange={setPhone}
      />

      <Field
        icon={<MailIcon />}
        placeholder="Email"
        type="email"
        value={email}
        onChange={setEmail}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          icon={<DepartureIcon />}
          placeholder="Départ"
          value={departure}
          onChange={setDeparture}
        />

        <Field
          icon={<ArrivalIcon />}
          placeholder="Arrivée"
          value={arrival}
          onChange={setArrival}
        />
      </div>

      <label className="group flex items-center gap-3 bg-[#F4F5F1] px-4 py-3 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-[#C8FF00]">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-white text-black transition group-focus-within:bg-[#C8FF00]">
          <TruckIcon className="h-5 w-5" />
        </span>

        <select
          value={selectedServiceId}
          onChange={(e) => setSelectedServiceId(e.target.value as QuoteServiceType)}
          className="w-full appearance-none border-0 bg-transparent text-sm font-black text-black outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0"
        >
          {quoteServices.map((service) => (
            <option key={service.id} value={service.id}>
              {service.label}
            </option>
          ))}
        </select>

        <span className="pointer-events-none text-xs font-black text-black/35">▾</span>
      </label>

      <label className="group block bg-[#F4F5F1] p-4 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-[#C8FF00]">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-black transition group-focus-within:bg-[#C8FF00]">
            <CargoIcon />
          </span>

          <span className="text-[10px] font-black uppercase tracking-[0.22em] text-black/60">
            Marchandise
          </span>
        </div>

        <textarea
          value={goodsDetails}
          onChange={(e) => setGoodsDetails(e.target.value)}
          className={cn(
            "w-full resize-none appearance-none border-0 bg-white/70 px-3 py-3 text-sm font-black text-black outline-none ring-0 placeholder:text-zinc-500 focus:border-0 focus:outline-none focus:ring-0",
            compact ? "min-h-[72px]" : "min-h-[90px]"
          )}
          placeholder="Volume, poids, contraintes, délai..."
        />
      </label>

      <button
        type="button"
        onClick={handleWhatsApp}
        disabled={!isFormValid}
        className={cn(
          "flex w-full items-center justify-center gap-3 px-6 py-4 text-sm font-black uppercase tracking-wide transition",
          isFormValid
            ? "bg-[#C8FF00] text-black hover:bg-black hover:text-white"
            : "cursor-not-allowed bg-zinc-200 text-zinc-400"
        )}
      >
        Envoyer la demande
        <span>↗</span>
      </button>
    </form>
  );
}

/* ------------------ Page ------------------ */

export default function NovotraluxHome() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#F4F5F1] font-sans leading-relaxed text-[#070807] selection:bg-[#C8FF00] selection:text-black">
      {/* HEADER */}
      <header
        className={cn(
          "fixed top-0 z-50 w-full px-4 transition-all duration-300 md:px-6",
          scrolled ? "pt-3" : "pt-5"
        )}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between border border-black/5 bg-white shadow-[0_18px_60px_rgba(0,0,0,0.07)] transition-all duration-300",
            scrolled ? "px-5 py-3" : "px-6 py-4 md:px-8"
          )}
        >
          <a href="/" className="flex shrink-0 items-center no-underline">
            <img
              src="/logo-novotralux3.png"
              alt="NOVOTRALUX"
              className={cn(
                "w-auto object-contain transition-all duration-300",
                scrolled ? "h-8 md:h-9" : "h-10 md:h-11"
              )}
            />
          </a>

          <div className="hidden flex-1 items-center justify-center gap-8 text-xs uppercase tracking-[0.22em] lg:flex xl:gap-12">
            {navLinks.map(([label, href], index) => (
              <a
                key={label}
                href={href}
                className="group relative whitespace-nowrap text-black no-underline transition hover:text-black"
              >
                {label}
                <span
                  className={cn(
                    "absolute -bottom-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C8FF00] opacity-0 transition group-hover:opacity-100",
                    index === 0 && "opacity-100"
                  )}
                />
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="group hidden shrink-0 items-center gap-4 bg-[#070807] px-6 py-4 text-[11px] font-black uppercase tracking-[0.18em] text-white no-underline transition hover:bg-[#C8FF00] hover:text-black lg:inline-flex xl:px-8"
          >
            Demander un devis
            <span className="text-[#C8FF00] transition group-hover:text-black">↗</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center border border-zinc-300 bg-white p-3 text-black transition hover:border-black lg:hidden"
            aria-label="Ouvrir le menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {menuOpen && (
          <div className="mx-auto max-w-7xl border-x border-b border-black/5 bg-white px-6 py-6 shadow-[0_18px_60px_rgba(0,0,0,0.08)] lg:hidden">
            <div className="flex flex-col gap-5 text-sm font-black uppercase tracking-[0.2em]">
              {navLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-black no-underline"
                >
                  {label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex justify-center bg-[#070807] px-6 py-4 text-white no-underline transition hover:bg-[#C8FF00] hover:text-black"
              >
                Demander un devis ↗
              </a>
            </div>
          </div>
        )}
      </header>

{/* HERO */}
<section className="relative overflow-hidden bg-[#F4F5F1] px-5 pt-28 md:px-6 md:pt-36">
  <div className="relative mx-auto max-w-7xl">
    <div className="relative min-h-[690px] overflow-hidden bg-[#DCDDD7] shadow-[0_24px_80px_rgba(0,0,0,0.08)] md:min-h-[760px] lg:min-h-[880px]">
      <div className="absolute inset-0 opacity-[0.045] bg-[linear-gradient(90deg,#000_1px,transparent_1px),linear-gradient(180deg,#000_1px,transparent_1px)] bg-[size:58px_58px]" />

      {/* Background text desktop only */}
      <div className="pointer-events-none absolute left-10 top-2 hidden text-[9.5rem] font-black uppercase leading-[0.82] tracking-[-0.09em] text-black/[0.045] lg:block">
        NOVO
        <br />
        TRALUX
      </div>

      <div className="absolute right-[-24%] top-[55px] h-[260px] w-[260px] rounded-full bg-[#C8FF00]/22 blur-[70px] md:right-[-5%] md:top-[95px] md:h-[320px] md:w-[320px] lg:right-[9%] lg:top-[105px] lg:h-[360px] lg:w-[360px] lg:blur-[80px]" />

      {/* Black block: starts immediately on mobile, desktop unchanged */}
      <div className="absolute left-0 top-0 h-[650px] w-full bg-[#171A18] md:top-[210px] md:h-[590px] lg:top-[250px] lg:h-[650px] lg:w-[68%]" />

      <div className="relative z-30 grid min-h-[690px] grid-cols-1 md:min-h-[760px] lg:min-h-[880px] lg:grid-cols-[0.58fr_0.42fr]">
        <div className="relative flex flex-col justify-start px-6 pt-6 pb-0 md:px-14 md:py-12 lg:justify-between lg:py-14">
          <div>
            {/* Hidden on mobile, visible from md */}
            <div className="hidden items-center gap-3 bg-white px-4 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.05)] md:inline-flex">
              <span className="h-2 w-2 bg-[#C8FF00]" />
              <span className="text-[11px] font-black uppercase tracking-[0.28em] text-black/70">
                Luxembourg · European Freight
              </span>
            </div>

            {/* No mobile spacing above title */}
            <div className="mt-0 md:mt-28 lg:mt-16 lg:pt-12">
              <h1 className="max-w-[660px] text-[3.45rem] font-black uppercase leading-[0.86] tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-[5.9rem]">
                Transport
                <br />
                routier
                <br />
                européen
              </h1>

              <p className="mt-5 max-w-[460px] text-base leading-relaxed text-white md:text-lg">
                Transport, affrètement, stockage et transit : des flux
                européens plus rapides, mieux coordonnés et pilotés de bout en
                bout avec une vraie capacité terrain.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 bg-[#C8FF00] px-7 py-4 text-sm font-black uppercase tracking-wide text-black no-underline transition hover:bg-white"
                >
                  Demander un devis
                  <span>↗</span>
                </a>

                <a
                  href="#transport"
                  className="inline-flex items-center bg-white/10 px-7 py-4 text-sm font-black uppercase tracking-wide text-white no-underline backdrop-blur transition hover:bg-white hover:text-black"
                >
                  Nos capacités
                </a>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "mt-6 hidden flex-wrap gap-3 transition md:flex",
              quoteOpen && "pointer-events-none opacity-0"
            )}
          >
            {["Transport", "Stockage", "Logistique"].map((item) => (
              <span
                key={item}
                className="bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-black shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop truck unchanged */}
        <div className="relative hidden lg:block">
          <div className="pointer-events-none absolute bottom-[95px] right-[-58px] z-40 w-[152%] max-w-[920px]">
            <img
              src="/novotralux-truck3.png"
              alt="Camion NOVOTRALUX"
              className="w-full object-contain drop-shadow-[0_35px_55px_rgba(0,0,0,0.36)]"
            />
          </div>

          <div className="absolute right-8 top-20 z-[90]">
            <button
              type="button"
              onClick={() => setQuoteOpen((v) => !v)}
              className={cn(
                "flex h-20 w-20 items-center justify-center text-3xl font-black shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition",
                quoteOpen
                  ? "bg-black text-[#C8FF00]"
                  : "bg-[#C8FF00] text-black hover:bg-white"
              )}
              aria-label="Afficher le devis rapide"
            >
              ↗
            </button>

            <div
              className={cn(
                "absolute right-24 top-0 z-[100] w-[390px] transition duration-300",
                quoteOpen
                  ? "pointer-events-auto translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-4 opacity-0"
              )}
            >
              <div className="bg-white p-6 shadow-[0_28px_90px_rgba(0,0,0,0.18)]">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.28em] text-black/35">
                      Quick quote
                    </p>

                    <h3 className="mt-2 text-3xl font-black uppercase leading-none tracking-[-0.05em] text-black">
                      Devis rapide
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center bg-[#0B0D0E] text-[#C8FF00]">
                    <TruckIcon />
                  </div>
                </div>

                <QuoteForm compact />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile truck restored */}
        <div className="relative z-30 block px-6 pb-0 lg:hidden">
          <img
            src="/novotralux-truck3.png"
            alt="Camion NOVOTRALUX"
            className="mx-auto mt-[-30px] w-[115%] max-w-[720px] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.28)]"
          />
        </div>
      </div>
    </div>
  </div>
</section>

      {/* INTRO SPLIT */}
      <section className={cn(SECTION, "bg-white text-black")}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-black p-4">
            <div className="mb-4 flex h-8 items-center bg-[#C8FF00] px-3">
              <span className="h-3 w-28 skew-x-[-25deg] bg-black" />
            </div>
            <img
              src="/hero-3.png"
              alt="Hub logistique SED-X"
              className="aspect-[4/3] w-full object-cover grayscale"
            />
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-zinc-500">
              Positionnement
            </p>

            <h2 className={cn("mt-4", H2)}>
              Plus qu’un transporteur. Une base opérationnelle.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-700 md:text-lg">
              La différence NOVOTRALUX, c’est l’association d’un transporteur
              européen et d’un hub industriel. Le client ne voit pas seulement un
              camion : il voit une capacité d’exécution complète.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                [
                  "Transport + stockage",
                  "Une offre intégrée pour gérer les flux avant, pendant et après transport.",
                  "✓",
                ],
                [
                  "Capacité terrain",
                  "SED-X apporte une profondeur physique : entrepôt, parking, transit, préparation.",
                  "▦",
                ],
                [
                  "Coordination claire",
                  "Un point d’entrée unique pour organiser, suivre et sécuriser les opérations.",
                  "→",
                ],
                [
                  "Vision européenne",
                  "Luxembourg comme base centrale, connecté aux corridors clés.",
                  "⌁",
                ],
              ].map(([title, desc, icon]) => (
                <div
                  key={title}
                  className="group flex items-start gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition hover:border-[#C8FF00] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-lg font-black text-black transition group-hover:bg-[#C8FF00]">
                    {icon}
                  </div>

                  <div>
                    <h3 className="text-base font-black leading-tight text-black">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ESSENTIAL POSITIONING */}
      <section id="transport" className={cn(SECTION, "bg-white text-black")}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.68fr_1.32fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="h-2.5 w-2.5 bg-[#C8FF00]" />
                <p className="text-xs font-black uppercase tracking-[0.22em] text-zinc-500">
                  NOVOTRALUX
                </p>
              </div>

              <h2 className={cn("mt-4 max-w-xl", H2)}>
                Transport intégré.
                <br />
                Capacité terrain.
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-600">
                NOVOTRALUX combine transport routier européen, affrètement réseau
                et infrastructure logistique via SED-X pour gérer les flux avec
                plus de contrôle, de réactivité et de continuité opérationnelle.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Luxembourg", "Europe", "SED-X", "B2B freight"].map((item) => (
                  <span
                    key={item}
                    className="bg-[#F4F5F1] px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-black"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex bg-black px-6 py-4 text-sm font-black uppercase tracking-wide text-white no-underline transition hover:bg-[#C8FF00] hover:text-black"
              >
                Obtenir un devis
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="group relative min-h-[580px] overflow-hidden bg-[#050605] text-white shadow-[0_22px_70px_rgba(0,0,0,0.14)] transition duration-300 hover:-translate-y-1"
                >
                  <div className="absolute left-0 top-0 z-30 h-3 w-[72%] bg-[#C8FF00] transition-all duration-300 group-hover:w-full" />

                  <div className="relative h-[235px] overflow-hidden bg-black md:h-[245px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover object-center opacity-[0.88] grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />

                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.05)_38%,rgba(0,0,0,0.72)_100%)]" />
                    <div className="absolute bottom-[-70px] right-[-40px] h-40 w-40 rounded-full bg-[#C8FF00]/16 blur-[60px]" />

                    <div className="absolute left-4 top-6">
                      <p className="text-xs font-black uppercase tracking-[0.085em] text-[#C8FF00]">
                        {String(index + 1).padStart(2, "0")} · {service.tag}
                      </p>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050605] via-[#050605]/72 to-transparent" />
                  </div>

                  <div className="relative bg-[#050605] px-6 pb-8">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-4 -translate-y-4 bg-gradient-to-t from-[#050605] via-[#050605]/70 to-transparent" />

                    <div className="relative z-10 flex min-h-[235px] flex-col justify-between">
                      <div>
                        <h3 className="max-w-[210px] text-2xl font-black uppercase leading-[0.96] tracking-[-0.055em] text-white md:text-[1.85rem]">
                          {service.title}
                        </h3>

                        <p className="mt-5 max-w-[300px] text-base leading-relaxed text-white/76">
                          {service.desc}
                        </p>
                      </div>

                      <div className="mt-7 flex items-center justify-between">
                        <div className="h-[2px] w-16 bg-[#C8FF00] transition-all duration-300 group-hover:w-28" />

                        <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/32">
                          NOVOTRALUX
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                className="group relative min-h-[260px] overflow-hidden bg-[#F4F5F1] p-6 transition duration-300 hover:-translate-y-1 hover:bg-[#0B0D0E] hover:text-white hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
              >
                <div className="absolute left-0 top-0 h-1.5 w-14 bg-[#C8FF00] transition-all duration-300 group-hover:w-full" />
                <div className="absolute right-0 top-0 h-24 w-24 bg-white transition duration-300 group-hover:bg-[#C8FF00]" />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center bg-white text-black shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition duration-300 group-hover:bg-[#C8FF00]">
                      <CapabilityIcon type={item.icon} />
                    </div>

                    <span className="text-[10px] font-black uppercase tracking-[0.22em] text-black/25 transition group-hover:text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-10">
                    <h3 className="text-2xl font-black uppercase leading-[0.9] tracking-[-0.05em]">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-sm leading-relaxed text-zinc-600 transition group-hover:text-white">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <div className="h-[2px] w-10 bg-[#C8FF00] transition-all duration-300 group-hover:w-20" />

                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-black/25 transition group-hover:text-white/60">
                      Capacity
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUI SOMMES-NOUS / MANIFESTO */}
      <section id="about" className={cn(SECTION, "bg-[#F4F5F1] text-black")}>
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-white px-6 py-20 text-center shadow-[0_18px_70px_rgba(0,0,0,0.06)] md:px-12 md:py-28">
            <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(90deg,#000_1px,transparent_1px),linear-gradient(180deg,#000_1px,transparent_1px)] bg-[size:56px_56px]" />

            <div className="relative z-10 mx-auto inline-flex items-center gap-3">
              <span className="h-2.5 w-2.5 bg-[#C8FF00]" />
              <p className="text-xs font-black uppercase tracking-[0.28em] text-zinc-500">
                Qui sommes-nous
              </p>
            </div>

            <h2 className="relative z-10 mx-auto mt-8 max-w-6xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.06em] text-black md:text-6xl lg:text-7xl">
              Nous ne faisons pas que déplacer des marchandises.
              <br />
              <span className="text-black">Nous organisons des flux.</span>
            </h2>

            <p className="relative z-10 mx-auto mt-10 max-w-4xl text-base leading-relaxed text-zinc-600 md:text-xl">
              NOVOTRALUX est une société luxembourgeoise de transport et de
              logistique pensée pour les entreprises qui ont besoin d’un partenaire
              fiable, réactif et structuré pour leurs opérations européennes.
            </p>

            <p className="relative z-10 mx-auto mt-6 max-w-4xl text-base leading-relaxed text-zinc-600 md:text-xl">
              Notre rôle : comprendre le besoin, mobiliser la bonne capacité,
              sécuriser l’exécution et apporter une continuité opérationnelle entre
              transport, stockage, transit et coordination terrain.
            </p>

            <div className="relative z-10 mx-auto mt-16 max-w-4xl border-y border-black/10 py-10">
              <p className="text-2xl font-black uppercase leading-tight tracking-[-0.04em] text-black md:text-4xl">
                “Un bon transporteur ne vend pas seulement un camion.
                <br className="hidden md:block" />
                Il vend de la maîtrise, du délai et de la tranquillité.”
              </p>

              <div className="mx-auto mt-8 h-[2px] w-20 bg-[#C8FF00]" />

              <p className="mt-5 text-xs font-black uppercase tracking-[0.24em] text-zinc-400">
                Vision NOVOTRALUX
              </p>
            </div>

            <div className="relative z-10 mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Clarté",
                  desc: "Un besoin cadré, une réponse lisible, une exécution suivie.",
                },
                {
                  title: "Réactivité",
                  desc: "Une capacité mobilisable pour les flux urgents ou récurrents.",
                },
                {
                  title: "Maîtrise",
                  desc: "Transport, stockage et transit organisés avec méthode.",
                },
                {
                  title: "Continuité",
                  desc: "Une logique opérationnelle de bout en bout.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="group bg-[#F4F5F1] p-6 text-left transition duration-300 hover:-translate-y-1 hover:bg-[#0B0D0E] hover:text-white"
                >
                  <div className="mb-8 h-2 w-10 bg-[#C8FF00] transition-all duration-300 group-hover:w-20" />

                  <h3 className="text-xl font-black uppercase tracking-[-0.04em]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 transition group-hover:text-white/68">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SED-X */}
      <section id="sedx" className={cn(SECTION, "bg-[#0B0D0E] text-white")}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.86fr] lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-2.5 w-2.5 bg-[#C8FF00]" />
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#C8FF00]">
                  SED-X
                </p>
              </div>

              <h2 className={cn("mt-5 max-w-4xl", H2)}>
                Une base industrielle au service du transport.
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/68 md:text-lg">
                SED-X apporte une profondeur opérationnelle concrète : stockage,
                parking poids lourds, cross-docking, préparation et transit pour
                renforcer la continuité des flux.
              </p>
            </div>

            <div className="relative">
              <div className="relative bg-black p-4 shadow-[0_24px_70px_rgba(0,0,0,0.22)] md:p-5">
                <div className="pointer-events-none absolute inset-0 border border-white/6" />

                <div className="relative mb-4 flex items-center justify-between bg-[#C8FF00] px-6 py-5">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 bg-black" />
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-black">
                      Différenciation
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden bg-[#C8FF00] px-8 py-9 text-black md:px-10 md:py-10">
                  <div className="relative z-10">
                    <h3 className="mt-5 max-w-[480px] text-2xl font-black uppercase leading-[0.9] tracking-[-0.05em] md:text-4xl">
                      Transporteur avec infrastructure.
                    </h3>

                    <p className="mt-7 max-w-[500px] text-base font-semibold leading-relaxed text-black/72 md:text-lg">
                      Peu d’opérateurs combinent exécution transport et capacité
                      physique pour absorber, stocker, préparer et structurer les
                      flux avec cohérence.
                    </p>

                    <div className="mt-10">
                      <a
                        href="https://sedx.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 bg-black px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-white no-underline transition hover:bg-white hover:text-black"
                      >
                        Accéder au site SED-X
                        <span className="text-[#C8FF00] transition group-hover:text-black">
                          ↗
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NETWORK */}
      <section id="reseau" className={cn(SECTION, "bg-[#F4F5F1]")}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="h-2.5 w-2.5 bg-[#C8FF00]" />
                <p className="text-xs font-black uppercase tracking-[0.22em] text-zinc-500">
                  Réseau européen
                </p>
              </div>

              <h2 className={cn("mt-4 max-w-xl", H2)}>
                Luxembourg au centre des corridors clés.
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-600">
                Une base luxembourgeoise, un hub industriel à Sedan et une
                couverture naturelle vers France, Belgique, Allemagne, Pays-Bas,
                Suisse, Italie, Espagne et Portugal.
              </p>
            </div>

            <div className="relative h-[520px] overflow-hidden">
              <img
                src="/network-map3.png"
                alt="Réseau européen NOVOTRALUX"
                className="h-full w-full object-cover opacity-95 [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_92%,transparent_100%),linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_92%,transparent_100%),linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
              />

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(244,245,241,0.38)_0%,rgba(244,245,241,0.10)_24%,rgba(244,245,241,0.02)_50%,rgba(244,245,241,0.10)_76%,rgba(244,245,241,0.38)_100%)]" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_110px_rgba(244,245,241,1)]" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section id="solutions" className={cn(SECTION, "bg-white text-black")}>
        <div className="mx-auto max-w-7xl">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-zinc-500">
              Secteurs
            </p>
            <h2 className={cn("mt-4 max-w-4xl", H2)}>
              Des flux adaptés aux secteurs exigeants.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <article
                key={sector.title}
                className="group relative min-h-[420px] overflow-hidden bg-black"
              >
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.18)_38%,rgba(0,0,0,0.72)_72%,rgba(0,0,0,0.96)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black via-black/80 to-transparent" />
                <div className="absolute left-0 top-0 h-3 w-32 bg-[#C8FF00] transition-all group-hover:w-full" />

                <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-6">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#C8FF00]">
                    Sector
                  </p>

                  <div>
                    <h3 className="text-3xl font-black uppercase leading-none tracking-[-0.04em] text-white">
                      {sector.title}
                    </h3>

                    <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                      {sector.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#F4F5F1] px-5 py-16 text-black md:px-6 md:py-20"
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(90deg,#000_1px,transparent_1px),linear-gradient(180deg,#000_1px,transparent_1px)] bg-[size:56px_56px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_460px]">
            <div className="relative overflow-hidden bg-[#0B0D0E] p-8 text-white md:p-10">
              <div className="absolute right-[-90px] top-[-90px] h-64 w-64 rounded-full bg-[#C8FF00]/15 blur-[80px]" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-3">
                  <span className="h-2 w-2 bg-[#C8FF00]" />
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-[#C8FF00]">
                    Contact
                  </p>
                </div>

                <h2 className="mt-8 max-w-2xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.055em] md:text-6xl">
                  Un flux à organiser ?
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70">
                  Envoyez votre besoin. NOVOTRALUX vous revient avec une solution
                  claire pour transport, stockage, transit ou flux régulier.
                </p>

                <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#C8FF00] text-black">
                      <LocationIcon />
                    </div>

                    <p className="mt-6 text-[10px] font-black uppercase tracking-[0.22em] text-white/35">
                      Base
                    </p>
                    <p className="mt-2 text-lg font-black leading-tight text-white">
                      Luxembourg / Grande Région
                    </p>
                  </div>

                  <div className="border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex h-10 w-10 items-center justify-center bg-[#C8FF00] text-black">
                      <BuildingIcon />
                    </div>

                    <p className="mt-6 text-[10px] font-black uppercase tracking-[0.22em] text-white/35">
                      Hub
                    </p>
                    <p className="mt-2 text-lg font-black leading-tight text-white">
                      SED-X
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {["Transport", "Stockage", "Transit", "Cross-docking"].map((item) => (
                    <span
                      key={item}
                      className="bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-black"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative bg-white p-6 shadow-[0_18px_60px_rgba(0,0,0,0.08)] md:p-7">
              <div className="absolute left-0 top-0 h-2 w-36 bg-[#C8FF00]" />

              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.26em] text-black/45">
                    Ask for a quote
                  </p>

                  <h3 className="mt-3 text-3xl font-black uppercase leading-none tracking-[-0.05em] text-black">
                    Demander un devis
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center bg-[#0B0D0E] text-[#C8FF00]">
                  <TruckIcon />
                </div>
              </div>

              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/8 bg-white px-5 py-8 md:px-6 md:py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <a href="/" className="inline-flex items-center no-underline">
              <img
                src="/logo-novotralux4.png"
                alt="NOVOTRALUX"
                className="h-9 w-auto object-contain md:h-10"
              />
            </a>

            <div className="h-[2px] w-16 bg-[#C8FF00]" />
          </div>

          <div className="flex flex-col gap-2 text-left md:text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-zinc-400">
              European Freight Solutions
            </p>

            <p className="text-xs font-black text-zinc-500">
              © {new Date().getFullYear()} NOVOTRALUX — Luxembourg
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
