"use client";

import { FormEvent, useMemo, useState } from "react";
import Script from "next/script";

type Language = "en" | "es";
type LeadType = "buyer" | "seller";

type LeadForm = {
  leadType: LeadType;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cityOrArea: string;
  budgetRange: string;
  buyingTimeframe: string;
  preApproved: string;
  propertyCity: string;
  propertyAddress: string;
  estimatedHomeValue: string;
  sellingTimeframe: string;
  preferredLanguage: string;
  notes: string;
  consent: boolean;
  website: string;
};

const initialBuyer: LeadForm = {
  leadType: "buyer",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  cityOrArea: "",
  budgetRange: "",
  buyingTimeframe: "",
  preApproved: "",
  propertyCity: "",
  propertyAddress: "",
  estimatedHomeValue: "",
  sellingTimeframe: "",
  preferredLanguage: "",
  notes: "",
  consent: false,
  website: "",
};

const initialSeller: LeadForm = {
  ...initialBuyer,
  leadType: "seller",
};

const t = {
  en: {
    brand: "TheActionTeam",
    navTeam: "Our Team",
    navBuy: "Buy",
    navSell: "Sell",
    navContact: "Contact",
    langEnglish: "English",
    langSpanish: "Español",
    heroEyebrow: "Real estate guidance + preferred lending support",
    heroTitle: "Your Next Move Starts Here",
    heroText:
      "Buy, sell, or explore your options with a trusted real estate team and preferred lending support by your side.",
    buyerButton: "I'm Buying",
    sellerButton: "I'm Selling",
    lenderButton: "Connect With Cesar",
    statOne: "Bilingual Support",
    statTwo: "Buying & Selling",
    statThree: "Preferred Lender",
    teamTitle: "Meet Your Home Team",
    teamText:
      "A welcoming team ready to help you move with confidence, clarity, and support from start to finish.",
    ernestinaTitle: "Action Team Lead",
    cesarTitle: "Loan Officer | Edge Home Finance",
    nmls: "NMLS 2744833",
    preferredTitle: "Preferred Lending Support",
    preferredText:
      "Cesar Rendon is available to help buyers understand financing options, prepare for pre-approval, and take the next step with confidence.",
    helpTitle: "How can we help?",
    helpText:
      "Choose the option that best fits your next step. We'll review your information and follow up soon.",
    buyerCardTitle: "Ready to Buy?",
    buyerCardText:
      "Tell us what you're looking for and we'll help you take the next step with confidence.",
    sellerCardTitle: "Thinking of Selling?",
    sellerCardText:
      "Connect with support, guidance, and a clear plan for your next move.",
    buyerFormTitle: "Buyer Information",
    sellerFormTitle: "Seller Information",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone",
    cityOrArea: "City or area of interest",
    budgetRange: "Budget range",
    buyingTimeframe: "Buying timeframe",
    preApproved: "Are you pre-approved?",
    propertyCity: "Property city",
    propertyAddress: "Property address (optional)",
    estimatedHomeValue: "Estimated home value",
    sellingTimeframe: "Selling timeframe",
    preferredLanguage: "Preferred language",
    notes: "Notes",
    selectOne: "Select one",
    yes: "Yes",
    no: "No",
    notSure: "Not sure",
    english: "English",
    spanish: "Spanish",
    both: "Either / Both",
    consent:
      "I agree to be contacted by The Action Team and its preferred lender by phone, text, or email regarding my inquiry. Message and data rates may apply. I can reply STOP to opt out.",
    submitBuyer: "Send Buyer Request",
    submitSeller: "Send Seller Request",
    submitting: "Sending...",
    success:
      "Thank you! Your information was received. A team member will reach out soon to help with your next step.",
    error:
      "Something went wrong. Please try again or call us directly.",
    footerText:
      "The Action Team and preferred lending support are here to help make your next move simple and stress-free.",
    licensing:
      "For licensing information, go to [www.nmlsconsumeraccess.org](https://www.nmlsconsumeraccess.org). Equal Housing Opportunity. This site is not a loan approval or commitment to lend.",
  },
  es: {
    brand: "TheActionTeam",
    navTeam: "Equipo",
    navBuy: "Comprar",
    navSell: "Vender",
    navContact: "Contacto",
    langEnglish: "English",
    langSpanish: "Español",
    heroEyebrow: "Bienes raíces + apoyo de financiamiento preferido",
    heroTitle: "Tu próximo paso comienza aquí",
    heroText:
      "Compra, vende o explora tus opciones con un equipo de bienes raíces confiable y apoyo de financiamiento preferido a tu lado.",
    buyerButton: "Quiero Comprar",
    sellerButton: "Quiero Vender",
    lenderButton: "Conectar con Cesar",
    statOne: "Apoyo Bilingüe",
    statTwo: "Comprar y Vender",
    statThree: "Prestamista Preferido",
    teamTitle: "Conoce a tu Equipo",
    teamText:
      "Un equipo listo para ayudarte con confianza, claridad y apoyo de principio a fin.",
    ernestinaTitle: "Líder de The Action Team",
    cesarTitle: "Oficial de Préstamos | Edge Home Finance",
    nmls: "NMLS 2744833",
    preferredTitle: "Apoyo de Financiamiento Preferido",
    preferredText:
      "Cesar Rendon está disponible para ayudar a los compradores a entender sus opciones de financiamiento, prepararse para la preaprobación y dar el siguiente paso con confianza.",
    helpTitle: "¿Cómo podemos ayudarte?",
    helpText:
      "Elige la opción que mejor describe tu próximo paso. Revisaremos tu información y nos comunicaremos pronto.",
    buyerCardTitle: "¿Listo para Comprar?",
    buyerCardText:
      "Cuéntanos qué estás buscando y te ayudaremos a dar el siguiente paso con confianza.",
    sellerCardTitle: "¿Pensando en Vender?",
    sellerCardText:
      "Conéctate con apoyo, orientación y un plan claro para tu próximo paso.",
    buyerFormTitle: "Información del Comprador",
    sellerFormTitle: "Información del Vendedor",
    firstName: "Nombre",
    lastName: "Apellido",
    email: "Correo electrónico",
    phone: "Teléfono",
    cityOrArea: "Ciudad o área de interés",
    budgetRange: "Rango de presupuesto",
    buyingTimeframe: "Tiempo para comprar",
    preApproved: "¿Ya tienes preaprobación?",
    propertyCity: "Ciudad de la propiedad",
    propertyAddress: "Dirección de la propiedad (opcional)",
    estimatedHomeValue: "Valor estimado de la vivienda",
    sellingTimeframe: "Tiempo para vender",
    preferredLanguage: "Idioma preferido",
    notes: "Notas",
    selectOne: "Selecciona una opción",
    yes: "Sí",
    no: "No",
    notSure: "No estoy seguro/a",
    english: "Inglés",
    spanish: "Español",
    both: "Cualquiera / Ambos",
    consent:
      "Acepto ser contactado por The Action Team y su prestamista preferido por teléfono, mensaje de texto o correo electrónico sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Puedo responder STOP para dejar de recibir mensajes.",
    submitBuyer: "Enviar Solicitud de Compra",
    submitSeller: "Enviar Solicitud de Venta",
    submitting: "Enviando...",
    success:
      "¡Gracias! Recibimos tu información. Un miembro del equipo se comunicará pronto para ayudarte con tu próximo paso.",
    error:
      "Algo salió mal. Inténtalo de nuevo o llámanos directamente.",
    footerText:
      "The Action Team y el apoyo de financiamiento preferido están aquí para ayudarte a que tu próximo paso sea simple y sin estrés.",
    licensing:
      "Para información de licencias, visita [www.nmlsconsumeraccess.org](https://www.nmlsconsumeraccess.org). Igualdad de Oportunidad de Vivienda. Este sitio no representa una aprobación de préstamo ni un compromiso de prestar.",
  },
};

const timeframeOptions = {
  en: ["ASAP", "0-3 months", "3-6 months", "6+ months", "Just exploring"],
  es: ["Lo antes posible", "0-3 meses", "3-6 meses", "6+ meses", "Solo estoy explorando"],
};

const budgetOptions = ["Under $200k", "$200k-$300k", "$300k-$400k", "$400k-$500k", "$500k+"];
const valueOptions = ["Under $200k", "$200k-$300k", "$300k-$400k", "$400k-$500k", "$500k+"];

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span className={`form-label ${required ? "required" : ""}`}>{label}</span>
      {children}
    </label>
  );
}

// Link used for the "Leave a Review on Google" button.
const GOOGLE_REVIEWS_URL = "https://share.google/9B6Dr8zvrMsUlD7bG";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeForm, setActiveForm] = useState<LeadType>("buyer");
  const [buyerForm, setBuyerForm] = useState<LeadForm>(initialBuyer);
  const [sellerForm, setSellerForm] = useState<LeadForm>(initialSeller);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const copy = t[language];
  const currentForm = activeForm === "buyer" ? buyerForm : sellerForm;

  const updateForm = (patch: Partial<LeadForm>) => {
    if (activeForm === "buyer") {
      setBuyerForm((prev) => ({ ...prev, ...patch }));
    } else {
      setSellerForm((prev) => ({ ...prev, ...patch }));
    }
  };

  const leadLabel = useMemo(() => {
    return activeForm === "buyer" ? copy.buyerFormTitle : copy.sellerFormTitle;
  }, [activeForm, copy.buyerFormTitle, copy.sellerFormTitle]);

  const scrollToForm = (type: LeadType) => {
    setActiveForm(type);
    setStatus("idle");
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submitLead = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...currentForm,
          language,
          source: "The Action Team Website",
        }),
      });

      if (!response.ok) {
        throw new Error("Lead submission failed");
      }

      setStatus("success");
      if (activeForm === "buyer") setBuyerForm(initialBuyer);
      if (activeForm === "seller") setSellerForm(initialSeller);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-red-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-red-100 bg-black shadow-sm">
              <img src="/images/action-team-logo.png" alt="The Action Team logo" className="h-full w-full object-contain p-1" />
            </span>
            <span className="text-xl font-black tracking-tight text-red-700 sm:text-2xl">{copy.brand}</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-bold text-gray-700 md:flex">
            <a href="#team" className="hover:text-red-700">{copy.navTeam}</a>
            <a href="#featured-listings" className="hover:text-red-700">Listings</a>
            <a href="#reviews" className="hover:text-red-700">Reviews</a>
            <button onClick={() => scrollToForm("buyer")} className="hover:text-red-700">{copy.navBuy}</button>
            <button onClick={() => scrollToForm("seller")} className="hover:text-red-700">{copy.navSell}</button>
            <a href="#contact" className="hover:text-red-700">{copy.navContact}</a>
          </nav>

          <div className="flex rounded-full border border-red-200 bg-white p-1 text-sm font-bold shadow-sm">
            <button
              onClick={() => setLanguage("en")}
              className={`rounded-full px-3 py-2 transition ${language === "en" ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("es")}
              className={`rounded-full px-3 py-2 transition ${language === "es" ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`}
            >
              ES
            </button>
          </div>
        </div>
      </header>

      <section id="top" className="hero-pattern overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-red-100 px-4 py-2 text-sm font-black uppercase tracking-wide text-red-800">
              {copy.heroEyebrow}
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
              {copy.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-700 sm:text-xl">
              {copy.heroText}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => scrollToForm("buyer")}
                className="rounded-full bg-red-700 px-7 py-4 text-center font-black text-white shadow-soft transition hover:bg-red-800"
              >
                {copy.buyerButton}
              </button>
              <button
                onClick={() => scrollToForm("seller")}
                className="rounded-full border-2 border-red-700 bg-white px-7 py-4 text-center font-black text-red-700 transition hover:bg-red-50"
              >
                {copy.sellerButton}
              </button>
              <button
                onClick={() => scrollToForm("buyer")}
                className="rounded-full border-2 border-gray-900 bg-gray-900 px-7 py-4 text-center font-black text-white transition hover:bg-black"
              >
                {copy.lenderButton}
              </button>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
              {[copy.statOne, copy.statTwo, copy.statThree].map((item) => (
                <div key={item} className="rounded-2xl border border-red-100 bg-white p-4 text-center shadow-sm">
                  <p className="text-sm font-black text-red-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-red-200 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-soft">
              <img src="/images/ernestina-hero.jpg" alt="Ernestina Preciado — The Preciado Action Team, RE/MAX Chairman's Club" className="h-auto w-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-red-700">TheActionTeam</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-gray-950 sm:text-5xl">{copy.teamTitle}</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">{copy.teamText}</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-1">
            <article className="mx-auto w-full max-w-4xl overflow-hidden rounded-[2rem] border border-red-100 bg-white shadow-soft">
              <div className="grid md:grid-cols-[1.1fr_1fr]">
                <div className="h-[320px] bg-red-50 md:h-auto">
                  <img src="/images/action-team-photo.jpg" alt="Ernestina Preciado and The Action Team" className="h-full w-full object-cover" />
                </div>
                <div className="p-8 md:p-10">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Team Leader</p>
                  <h3 className="mt-2 text-3xl font-black text-gray-950">Ernestina Preciado</h3>
                  <p className="mt-2 text-lg font-bold text-red-700">{copy.ernestinaTitle}</p>
                  <a href="tel:7082033333" className="mt-5 inline-flex rounded-full bg-red-700 px-5 py-3 font-black text-white hover:bg-red-800">
                    708-203-3333
                  </a>
                  <p className="mt-3">
                    <a href="mailto:topbrokertina@gmail.com" className="font-bold text-red-700 hover:text-red-800">topbrokertina@gmail.com</a>
                  </p>
                </div>
              </div>
            </article>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <p className="text-center text-xs font-black uppercase tracking-[0.2em] text-gray-500">Action Team Members</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <article className="overflow-hidden rounded-[1.5rem] border border-red-100 bg-white shadow-soft">
                <div className="h-[320px] overflow-hidden bg-red-50">
                  <img src="/images/alleandra-pinkston.jpg" alt="Alleandra Pinkston" className="h-full w-full object-cover scale-[1.35]" style={{ objectPosition: "center 35%" }} />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-black text-gray-950">Alleandra Pinkston</h3>
                  <p className="mt-1 text-sm font-bold text-red-700">Action Team Member</p>
                </div>
              </article>

              <article className="overflow-hidden rounded-[1.5rem] border border-red-100 bg-white shadow-soft">
                <div className="h-[320px] overflow-hidden bg-red-50">
                  <img src="/images/kassandra-yousef.jpg" alt="Kassandra Yousef" className="h-full w-full object-cover" style={{ objectPosition: "center 5%" }} />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-black text-gray-950">Kassandra Yousef</h3>
                  <p className="mt-1 text-sm font-bold text-red-700">Action Team Member</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-listings" className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-red-700">Featured Listings</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-gray-950 sm:text-5xl">A selection of recent listings</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">Across Chicagoland and the south suburbs.</p>
          </div>

          {/* Hero — active listing */}
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-soft">
            <div className="grid lg:grid-cols-[1.4fr_1fr]">
              <div className="h-[360px] overflow-hidden lg:h-auto">
                <img src="/images/listings/lockwood-oak-lawn.webp" alt="10745 Lockwood Ave, Oak Lawn, IL — currently listed" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-yellow-500"></span>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-yellow-700">Currently Listed · Under Contract</p>
                </div>
                <h3 className="mt-4 text-3xl font-black text-gray-950">10745 Lockwood Ave</h3>
                <p className="mt-1 text-lg font-bold text-gray-600">Oak Lawn, IL 60453</p>
                <p className="mt-5 text-4xl font-black text-gray-950">$629,000</p>
                <p className="mt-4 text-base text-gray-700">4 bed · 3.5 bath · 3,178 sqft · 2-car garage</p>
              </div>
            </div>
          </div>

          {/* Sold grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white shadow-soft">
              <div className="h-[240px] overflow-hidden">
                <img src="/images/listings/western-beecher.webp" alt="Sold listing in Beecher, IL" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Sold · 2026</p>
                <h3 className="mt-3 text-xl font-black text-gray-950">Beecher, IL</h3>
                <p className="mt-3 text-sm text-gray-600">3 bed · 2.5 bath · 2,700 sqft · 5-acre lot</p>
                <p className="mt-3 text-2xl font-black text-gray-950">$420,000</p>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white shadow-soft">
              <div className="h-[240px] overflow-hidden">
                <img src="/images/listings/major-chicago.webp" alt="Sold listing in Chicago, IL" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Sold · 2025</p>
                <h3 className="mt-3 text-xl font-black text-gray-950">Chicago, IL</h3>
                <p className="mt-3 text-sm text-gray-600">3 bed · 1.5 bath · 1,152 sqft</p>
                <p className="mt-3 text-2xl font-black text-gray-950">$400,000</p>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white shadow-soft">
              <div className="h-[240px] overflow-hidden">
                <img src="/images/listings/artesian-chicago.webp" alt="Sold listing in Chicago, IL" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Sold · 2025</p>
                <h3 className="mt-3 text-xl font-black text-gray-950">Chicago, IL</h3>
                <p className="mt-3 text-sm text-gray-600">4 bed · 2.5 bath · 3,500 sqft</p>
                <p className="mt-3 text-2xl font-black text-gray-950">$369,900</p>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white shadow-soft">
              <div className="h-[240px] overflow-hidden">
                <img src="/images/listings/oketo-bridgeview.webp" alt="Sold listing in Bridgeview, IL" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Sold · 2025</p>
                <h3 className="mt-3 text-xl font-black text-gray-950">Bridgeview, IL</h3>
                <p className="mt-3 text-sm text-gray-600">3 bed · 2 bath · 1,221 sqft</p>
                <p className="mt-3 text-2xl font-black text-gray-950">$350,000</p>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white shadow-soft">
              <div className="h-[240px] overflow-hidden">
                <img src="/images/listings/laramie-burbank.webp" alt="Sold listing in Burbank, IL" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Sold · 2025</p>
                <h3 className="mt-3 text-xl font-black text-gray-950">Burbank, IL</h3>
                <p className="mt-3 text-sm text-gray-600">4 bed · 1 bath · 1,200 sqft</p>
                <p className="mt-3 text-2xl font-black text-gray-950">$307,500</p>
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white shadow-soft">
              <div className="h-[240px] overflow-hidden">
                <img src="/images/listings/wherry-orland-park.webp" alt="Sold listing in Orland Park, IL" className="image-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Sold · 2024</p>
                <h3 className="mt-3 text-xl font-black text-gray-950">Orland Park, IL</h3>
                <p className="mt-3 text-sm text-gray-600">2 bed · 2.5 bath · 1,300 sqft</p>
                <p className="mt-3 text-2xl font-black text-gray-950">$264,000</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-red-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-red-700">5-Star Reviews</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-gray-950 sm:text-5xl">What Clients Are Saying</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">Real reviews from real clients on Google.</p>
          </div>

          <div className="mt-12">
            <Script src="https://static.elfsight.com/platform/platform.js" strategy="afterInteractive" />
            <div className="elfsight-app-9c075804-ef75-45dc-9662-aaa7e960b5ce" data-elfsight-app-lazy></div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-red-200 bg-white px-7 py-4 text-center font-black text-red-700 shadow-soft transition hover:bg-red-50"
            >
              Leave a Review on Google
            </a>
          </div>
        </div>
      </section>

      <section className="red-gradient px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
            <div className="h-[280px] bg-red-50">
              <img src="/images/cesar-rendon.jpg" alt="Cesar Rendon, preferred lender" className="image-cover" style={{ objectPosition: "center 15%" }} />
            </div>
            <div className="p-6 text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-red-700">Preferred Lender</p>
              <h3 className="mt-2 text-2xl font-black text-gray-950">Cesar Rendon</h3>
              <p className="mt-1 text-sm font-bold text-gray-700">{copy.cesarTitle}</p>
              <p className="text-xs font-bold text-gray-500">{copy.nmls}</p>
              <div className="mt-4 flex flex-col items-center gap-2">
                <a href="tel:3123208009" className="rounded-full bg-red-700 px-5 py-2.5 text-sm font-black text-white hover:bg-red-800">
                  312-320-8009
                </a>
                <a href="mailto:cesar.rendon@edgehomefinance.com" className="text-xs font-bold text-red-700 hover:text-red-800">cesar.rendon@edgehomefinance.com</a>
              </div>
              <div className="mt-5 border-t border-gray-100 pt-4">
                <img src="/images/edge-home-finance-logo.png" alt="Edge Home Finance" className="mx-auto max-h-10 w-auto object-contain" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">{copy.preferredTitle}</h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-red-50">{copy.preferredText}</p>
            <button
              onClick={() => scrollToForm("buyer")}
              className="mt-7 rounded-full bg-white px-7 py-4 font-black text-red-700 shadow-soft transition hover:bg-red-50"
            >
              {copy.lenderButton}
            </button>
          </div>
        </div>
      </section>

      <section id="lead-form" className="bg-red-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-red-700">Start here</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-gray-950 sm:text-5xl">{copy.helpTitle}</h2>
              <p className="mt-4 text-lg leading-8 text-gray-700">{copy.helpText}</p>

              <div className="mt-8 grid gap-4">
                <button
                  onClick={() => scrollToForm("buyer")}
                  className={`rounded-3xl border p-6 text-left shadow-sm transition ${activeForm === "buyer" ? "border-red-700 bg-white ring-4 ring-red-100" : "border-red-100 bg-white hover:border-red-300"}`}
                >
                  <h3 className="text-2xl font-black text-gray-950">{copy.buyerCardTitle}</h3>
                  <p className="mt-2 leading-7 text-gray-600">{copy.buyerCardText}</p>
                </button>
                <button
                  onClick={() => scrollToForm("seller")}
                  className={`rounded-3xl border p-6 text-left shadow-sm transition ${activeForm === "seller" ? "border-red-700 bg-white ring-4 ring-red-100" : "border-red-100 bg-white hover:border-red-300"}`}
                >
                  <h3 className="text-2xl font-black text-gray-950">{copy.sellerCardTitle}</h3>
                  <p className="mt-2 leading-7 text-gray-600">{copy.sellerCardText}</p>
                </button>
              </div>
            </div>

            <form onSubmit={submitLead} className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-7 flex items-center justify-between gap-4">
                <h3 className="text-3xl font-black text-gray-950">{leadLabel}</h3>
                <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">
                  {activeForm === "buyer" ? copy.buyerButton : copy.sellerButton}
                </span>
              </div>

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={currentForm.website}
                onChange={(event) => updateForm({ website: event.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={copy.firstName} required>
                  <input className="form-field" required value={currentForm.firstName} onChange={(e) => updateForm({ firstName: e.target.value })} />
                </Field>
                <Field label={copy.lastName} required>
                  <input className="form-field" required value={currentForm.lastName} onChange={(e) => updateForm({ lastName: e.target.value })} />
                </Field>
                <Field label={copy.email} required>
                  <input className="form-field" required type="email" value={currentForm.email} onChange={(e) => updateForm({ email: e.target.value })} />
                </Field>
                <Field label={copy.phone} required>
                  <input className="form-field" required type="tel" value={currentForm.phone} onChange={(e) => updateForm({ phone: e.target.value })} />
                </Field>

                {activeForm === "buyer" ? (
                  <>
                    <Field label={copy.cityOrArea} required>
                      <input className="form-field" required value={currentForm.cityOrArea} onChange={(e) => updateForm({ cityOrArea: e.target.value })} />
                    </Field>
                    <Field label={copy.budgetRange}>
                      <select className="form-field" value={currentForm.budgetRange} onChange={(e) => updateForm({ budgetRange: e.target.value })}>
                        <option value="">{copy.selectOne}</option>
                        {budgetOptions.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </Field>
                    <Field label={copy.buyingTimeframe} required>
                      <select className="form-field" required value={currentForm.buyingTimeframe} onChange={(e) => updateForm({ buyingTimeframe: e.target.value })}>
                        <option value="">{copy.selectOne}</option>
                        {timeframeOptions[language].map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </Field>
                    <Field label={copy.preApproved} required>
                      <select className="form-field" required value={currentForm.preApproved} onChange={(e) => updateForm({ preApproved: e.target.value })}>
                        <option value="">{copy.selectOne}</option>
                        <option>{copy.yes}</option>
                        <option>{copy.no}</option>
                        <option>{copy.notSure}</option>
                      </select>
                    </Field>
                  </>
                ) : (
                  <>
                    <Field label={copy.propertyCity} required>
                      <input className="form-field" required value={currentForm.propertyCity} onChange={(e) => updateForm({ propertyCity: e.target.value })} />
                    </Field>
                    <Field label={copy.propertyAddress}>
                      <input className="form-field" value={currentForm.propertyAddress} onChange={(e) => updateForm({ propertyAddress: e.target.value })} />
                    </Field>
                    <Field label={copy.estimatedHomeValue}>
                      <select className="form-field" value={currentForm.estimatedHomeValue} onChange={(e) => updateForm({ estimatedHomeValue: e.target.value })}>
                        <option value="">{copy.selectOne}</option>
                        {valueOptions.map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </Field>
                    <Field label={copy.sellingTimeframe} required>
                      <select className="form-field" required value={currentForm.sellingTimeframe} onChange={(e) => updateForm({ sellingTimeframe: e.target.value })}>
                        <option value="">{copy.selectOne}</option>
                        {timeframeOptions[language].map((option) => <option key={option}>{option}</option>)}
                      </select>
                    </Field>
                  </>
                )}

                <Field label={copy.preferredLanguage}>
                  <select className="form-field" value={currentForm.preferredLanguage} onChange={(e) => updateForm({ preferredLanguage: e.target.value })}>
                    <option value="">{copy.selectOne}</option>
                    <option>{copy.english}</option>
                    <option>{copy.spanish}</option>
                    <option>{copy.both}</option>
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field label={copy.notes}>
                    <textarea className="form-field min-h-28" value={currentForm.notes} onChange={(e) => updateForm({ notes: e.target.value })} />
                  </Field>
                </div>
              </div>

              <label className="mt-6 flex gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm leading-6 text-gray-700">
                <input
                  type="checkbox"
                  required
                  checked={currentForm.consent}
                  onChange={(event) => updateForm({ consent: event.target.checked })}
                  className="mt-1 h-5 w-5 rounded border-red-300 text-red-700"
                />
                <span>{copy.consent}</span>
              </label>

              {status === "success" && (
                <div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-4 font-bold text-green-800">{copy.success}</div>
              )}
              {status === "error" && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 font-bold text-red-800">{copy.error}</div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 w-full rounded-full bg-red-700 px-7 py-4 text-center font-black text-white shadow-soft transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? copy.submitting : activeForm === "buyer" ? copy.submitBuyer : copy.submitSeller}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-red-100 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-black">
                <img src="/images/action-team-logo.png" alt="The Action Team logo" className="h-full w-full object-contain p-1" />
              </span>
              <div>
                <p className="text-2xl font-black text-red-700">TheActionTeam</p>
                <p className="text-sm font-bold text-gray-500">Ernestina Preciado</p>
              </div>
            </div>
            <p className="mt-5 max-w-xl leading-7 text-gray-600">{copy.footerText}</p>
          </div>

          <div className="rounded-[2rem] border border-red-100 bg-red-50 p-6">
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center rounded-xl bg-black px-4 py-3">
                <img src="/images/remax10-logo.png" alt="RE/MAX 10" className="h-9 w-auto object-contain" />
              </span>
              <img src="/images/edge-home-finance-logo.png" alt="Edge Home Finance" className="max-h-14 w-auto object-contain" />
              <img src="/images/equal-housing-opportunity.png" alt="Equal Housing Opportunity" className="h-14 w-14 object-contain" />
              <a href="https://www.nmlsconsumeraccess.org/EntityDetails.aspx/company/2289" target="_blank" rel="noopener noreferrer" aria-label="NMLS Consumer Access">
                <img src="/images/nmls-consumer-access.png" alt="NMLS Consumer Access" className="h-14 w-auto object-contain" />
              </a>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-6 text-gray-700">
              <p>
                <strong>Ernestina Preciado</strong> | Action Team Lead | <a href="tel:7082033333" className="font-bold text-red-700">708-203-3333</a><br />
                <a href="mailto:topbrokertina@gmail.com" className="font-bold text-red-700">topbrokertina@gmail.com</a>
              </p>
              <p>
                <strong>Cesar Rendon</strong> | {copy.cesarTitle} | NMLS 2744833 | <a href="tel:3123208009" className="font-bold text-red-700">312-320-8009</a><br />
                <a href="mailto:cesar.rendon@edgehomefinance.com" className="font-bold text-red-700">cesar.rendon@edgehomefinance.com</a>
              </p>
              <p>{copy.licensing}</p>
              <p className="text-xs text-gray-500">Each Office Is Independently Owned and Operated.</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl space-y-4 border-t border-gray-200 pt-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-gray-600">
            {/* TODO: replace with Edge Home Finance NMLS Consumer Access entity URL */}
            <a href="https://www.nmlsconsumeraccess.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-red-700 underline hover:text-red-800">
              NMLS Consumer Access
            </a>
            <span className="text-gray-300">|</span>
            {/* TODO: replace with Edge Home Finance Privacy Policy URL */}
            <a href="#" className="text-red-700 underline hover:text-red-800">Privacy Policy</a>
            <span className="text-gray-300">|</span>
            {/* TODO: replace with Edge Home Finance Terms of Use URL */}
            <a href="#" className="text-red-700 underline hover:text-red-800">Terms of Use</a>
          </div>

          <p className="text-xs leading-5 text-gray-500">
            {/* TODO: replace with Edge Home Finance customer service phone and email */}
            Complaints may be directed to: [Edge customer service phone] or email us: [Edge customer service email].
          </p>

          <p className="text-xs leading-5 text-gray-500">
            {/* TODO: confirm list of states Cesar Rendon (NMLS 2744833) is licensed in, and update Legal Disclosures link to Edge's URL */}
            Licensed In: IL &mdash; <a href="#" className="text-red-700 underline hover:text-red-800">Legal Disclosures</a>
          </p>

          <p className="text-xs leading-5 text-gray-500">
            {/* TODO: replace this paragraph with Edge Home Finance's official corporate disclosure language (NMLS#, corporate address, equal housing statement, etc.). The structure of this paragraph is preserved for layout; the wording must come from Edge compliance. */}
            Cesar Rendon | NMLS 2744833 | Loan Officer at Edge Home Finance LLC. Edge Home Finance LLC NMLS [pending]. [Pending: Edge corporate address and phone]. This is not an offer to enter into an agreement. Not all applicants will qualify. Information, rates, and programs are subject to change without notice. All products are subject to credit and property approval. Other restrictions and limitations may apply. Equal Housing Opportunity.
          </p>
        </div>
      </footer>
    </main>
  );
}
