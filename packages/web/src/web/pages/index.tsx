import { useState } from "react";
import { useCreateBooking } from "../queries/bookings";

const PHONE_DISPLAY = "(629) 332-5928";
const PHONE_TEL = "+16293325928";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Results", href: "#results" },
  { label: "Services", href: "#services" },
  { label: "Areas", href: "#areas" },
  { label: "Book", href: "#book" },
];

type PriceGroup = {
  title: string;
  rows: { label: string; price: string }[];
};

const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "Full Details (Interior + Exterior)",
    rows: [
      { label: "Coupe / Sedan", price: "$160" },
      { label: "Small SUV / Crossover", price: "$190" },
      { label: "Truck / Crew Cab", price: "$210" },
      { label: "Large SUV / Minivan", price: "$240" },
    ],
  },
  {
    title: "Interior-Only Details (Deep Cabin Clean)",
    rows: [
      { label: "Coupe / Sedan", price: "$95" },
      { label: "Small SUV / Crossover", price: "$115" },
      { label: "Truck / Crew Cab", price: "$130" },
      { label: "Large SUV / Minivan", price: "$150" },
    ],
  },
  {
    title: "Premium Exterior-Only",
    rows: [
      { label: "Coupe / Sedan", price: "$80" },
      { label: "Small SUV / Crossover", price: "$95" },
      { label: "Truck / Crew Cab", price: "$110" },
      { label: "Large SUV / Minivan", price: "$120" },
    ],
  },
];

const SERVICE_AREAS = [
  "Franklin",
  "Nashville",
  "Murfreesboro",
  "Brentwood",
  "Bellevue",
  "Spring Hill",
  "Cool Springs",
  "Belle Meade",
  "Green Hills",
  "Thompson Station",
  "Dickson",
  "Bon Aqua",
  "Lyles",
  "Columbia",
  "Fairview",
];

const RULES = [
  {
    title: "Engine Disclaimers",
    body: "We specialize strictly in premium interior & exterior surface detailing. We do not provide engine bay cleaning.",
  },
  {
    title: "Site Requirements",
    body: "Mobile jobs require access to a standard outdoor water spigot and a standard electrical outlet at your location.",
  },
  {
    title: "Personal Items",
    body: "Please ensure all personal belongings, trash, and valuables are removed from the vehicle cabin prior to your appointment time.",
  },
  {
    title: "Weather Policy",
    body: "In the event of severe weather or heavy rainfall, we will contact you directly to easily reschedule your appointment to the next available clear slot.",
  },
];

const PHOTOS = [
  { src: "/images/photo1.jpg", caption: "Foam bath — full exterior decontamination" },
  { src: "/images/photo2.jpg", caption: "Cockpit reset — deep interior detail" },
  { src: "/images/photo3.jpg", caption: "Rear cabin — leather & carpet restoration" },
];

const PACKAGE_OPTIONS = [
  "Full Detail (Interior + Exterior)",
  "Interior-Only Detail (Deep Cabin Clean)",
  "Premium Exterior-Only",
  "Monthly Maintenance Plan",
];

const VEHICLE_OPTIONS = [
  "Coupe / Sedan",
  "Small SUV / Crossover",
  "Truck / Crew Cab",
  "Large SUV / Minivan",
];

const WINDOW_OPTIONS = [
  "Early Morning (6:30 AM - 9:00 AM) Mon-Sat Only",
  "Mid-Day Session (9:00 AM - 1:00 PM)",
  "Afternoon Session (1:00 PM - 5:00 PM)",
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-medium uppercase tracking-[0.35em] pmd-gold">
      {children}
    </span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-4xl md:text-5xl font-light leading-tight gold-text mt-3">
      {children}
    </h2>
  );
}

function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[var(--pmd-border)] bg-[rgba(10,10,10,0.82)] backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center shrink-0">
          <img
            src="/images/logo.png"
            alt="Paradox Mobile Detailing"
            className="h-14 w-auto object-contain"
          />
        </a>
        <nav className="hidden md:flex items-center gap-9">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[13px] uppercase tracking-[0.2em] text-[var(--pmd-muted)] hover:text-[var(--pmd-gold-bright)] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={`tel:${PHONE_TEL}`}
          className="shrink-0 gold-bg text-black font-semibold text-sm px-4 md:px-6 py-2.5 rounded-full flex items-center gap-2 hover:brightness-110 transition"
        >
          <PhoneIcon className="w-4 h-4" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.4 11.4 0 003.57.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative pt-36 pb-24 md:pt-44 md:pb-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, rgba(197,160,89,0.5), transparent 70%)",
        }}
      />
      <div className="max-w-5xl mx-auto px-5 text-center relative">
        <div className="reveal" style={{ animationDelay: "0.05s" }}>
          <Eyebrow>Owner-Operated · Middle Tennessee</Eyebrow>
        </div>
        <h1
          className="reveal font-display text-5xl md:text-7xl font-light leading-[1.05] mt-5 gold-text"
          style={{ animationDelay: "0.15s" }}
        >
          Premium mobile detailing for vehicles that deserve more.
        </h1>
        <p
          className="reveal max-w-3xl mx-auto mt-8 text-[15px] md:text-base leading-[1.85] text-[var(--pmd-muted)]"
          style={{ animationDelay: "0.28s" }}
        >
          Many large detailing operations rely on high-volume turnarounds, which can lead
          to rushed results. At Paradox, we take a different approach. Because we are
          owner-operated, your vehicle receives unhurried, meticulous attention from start
          to finish. We use the exact same industry-leading, professional-grade products
          as major shops&mdash;like P&amp;S and Koch Chemie&mdash;but combine them with the
          focused care of a specialist. Every service is backed by our 100% satisfaction
          guarantee to ensure flawless results and complete peace of mind.
        </p>
        <div
          className="reveal flex flex-wrap items-center justify-center gap-4 mt-10"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href="#book"
            className="gold-bg text-black font-semibold text-sm uppercase tracking-wide px-8 py-3.5 rounded-full hover:brightness-110 transition"
          >
            Request an Appointment
          </a>
          <a
            href="#services"
            className="border border-[var(--pmd-border)] text-[var(--pmd-gold-bright)] font-medium text-sm uppercase tracking-wide px-8 py-3.5 rounded-full hover:border-[var(--pmd-gold)] transition"
          >
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 md:py-24 border-t border-[var(--pmd-border)]">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center">
          <Eyebrow>The Story Behind the Name</Eyebrow>
          <SectionTitle>Making the impossible happen</SectionTitle>
          <div className="gold-rule w-24 mx-auto mt-6" />
        </div>
        <div className="mt-10 space-y-6 text-[15px] md:text-base leading-[1.9] text-[var(--pmd-muted)]">
          <p>
            A paradox is something that seems impossible, yet is true. In the automotive
            world, the ultimate paradox is maintaining a vehicle in original,
            factory-fresh condition while actually driving and using it every day. Whether
            it is a daily commuter, a hard-working truck, or an exotic sports car that
            needs to be properly restored, every vehicle faces the same issue.
          </p>
          <p>
            They don&apos;t just get dirty&mdash;their surfaces get weathered by daily use.
            They don&apos;t need a rushed, aggressive scrub; they require patient
            restoration. I chose the name Paradox because we make the impossible happen.
          </p>
        </div>
        <p className="mt-8 font-display text-2xl text-[var(--pmd-gold-bright)] text-right">
          &mdash; Enok DeLoach, Owner &amp; Specialist
        </p>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="py-20 md:py-24 border-t border-[var(--pmd-border)]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center">
          <Eyebrow>Portfolio</Eyebrow>
          <SectionTitle>Recent Neighborhood Results</SectionTitle>
          <div className="gold-rule w-24 mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {PHOTOS.map((p) => (
            <figure
              key={p.src}
              className="group pmd-panel rounded-2xl overflow-hidden hover:border-[var(--pmd-gold)] transition"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.src}
                  alt={p.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm text-[var(--pmd-muted)] border-t border-[var(--pmd-border)]">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-24 border-t border-[var(--pmd-border)]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center">
          <Eyebrow>Services &amp; Pricing</Eyebrow>
          <SectionTitle>Transparent, flat-rate detailing</SectionTitle>
          <div className="gold-rule w-24 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {PRICE_GROUPS.map((group) => (
            <div key={group.title} className="pmd-panel rounded-2xl p-7">
              <h3 className="font-display text-2xl text-[var(--pmd-gold-bright)] leading-snug min-h-[3.5rem]">
                {group.title}
              </h3>
              <div className="gold-rule w-full mt-4 mb-2" />
              <ul>
                {group.rows.map((r) => (
                  <li
                    key={r.label}
                    className="flex items-center justify-between py-3 border-b border-[var(--pmd-border)] last:border-b-0"
                  >
                    <span className="text-[var(--pmd-muted)] text-sm">{r.label}</span>
                    <span className="pmd-gold font-semibold">{r.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Add-ons + Plan */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="pmd-panel rounded-2xl p-7">
            <h3 className="font-display text-2xl text-[var(--pmd-gold-bright)]">
              Available Add-ons
            </h3>
            <div className="gold-rule w-full mt-4 mb-2" />
            <ul>
              <li className="flex items-center justify-between py-3 border-b border-[var(--pmd-border)]">
                <span className="text-[var(--pmd-muted)] text-sm">
                  Heavy Pet Hair or Severe Stains
                </span>
                <span className="pmd-gold font-semibold">+$40</span>
              </li>
              <li className="flex items-center justify-between py-3">
                <span className="text-[var(--pmd-muted)] text-sm">
                  Ceramic-Infused Gloss Treatment
                </span>
                <span className="pmd-gold font-semibold">+$25</span>
              </li>
            </ul>
          </div>

          <div className="pmd-panel rounded-2xl p-7 flex flex-col">
            <h3 className="font-display text-2xl text-[var(--pmd-gold-bright)]">
              Monthly Maintenance Plan
            </h3>
            <div className="gold-rule w-full mt-4 mb-4" />
            <p className="text-sm leading-relaxed text-[var(--pmd-muted)]">
              Keep your vehicle factory-fresh year-round. Only available to regular
              returning neighborhood clients after an initial baseline service.
            </p>
            <div className="mt-auto pt-5 flex items-center justify-between">
              <span className="text-[var(--pmd-muted)] text-sm">
                Recurring Monthly Visit (Every 4 Weeks)
              </span>
              <span className="gold-text font-bold text-xl whitespace-nowrap">
                15% OFF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section id="areas" className="py-20 md:py-24 border-t border-[var(--pmd-border)]">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center">
          <Eyebrow>Where We Come to You</Eyebrow>
          <SectionTitle>Service Areas</SectionTitle>
          <div className="gold-rule w-24 mx-auto mt-6" />
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {SERVICE_AREAS.map((city) => (
            <span
              key={city}
              className="border border-[var(--pmd-border)] rounded-full px-5 py-2.5 text-sm text-[var(--pmd-text)] hover:border-[var(--pmd-gold)] hover:text-[var(--pmd-gold-bright)] transition"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function RulesBox() {
  return (
    <div className="pmd-panel rounded-2xl p-7 md:p-8">
      <h3 className="font-display text-2xl text-[var(--pmd-gold-bright)]">
        Before You Book — Please Note
      </h3>
      <div className="gold-rule w-full mt-4 mb-6" />
      <div className="grid sm:grid-cols-2 gap-6">
        {RULES.map((r) => (
          <div key={r.title} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--pmd-gold)] shrink-0" />
            <div>
              <p className="pmd-gold font-semibold text-sm uppercase tracking-wide">
                {r.title}
              </p>
              <p className="text-sm text-[var(--pmd-muted)] leading-relaxed mt-1">
                {r.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingForm() {
  const createBooking = useCreateBooking();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    packageType: "",
    vehicleSize: "",
    preferredDate: "",
    window: "",
    notes: "",
  });

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking.mutate(
      { ...form, notes: form.notes || undefined },
      { onSuccess: () => setSubmitted(true) },
    );
  };

  if (submitted) {
    return (
      <div className="pmd-panel rounded-2xl p-10 text-center">
        <div className="mx-auto w-14 h-14 rounded-full gold-bg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-black" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="font-display text-3xl gold-text mt-5">Request Received</h3>
        <p className="text-[var(--pmd-muted)] mt-3 max-w-md mx-auto">
          Thank you, {form.fullName.split(" ")[0] || "friend"}. Enok will personally
          reach out to {form.phone} to confirm your appointment window. No deposit
          required.
        </p>
        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-flex items-center gap-2 mt-6 text-[var(--pmd-gold-bright)] hover:underline"
        >
          <PhoneIcon className="w-4 h-4" /> Need it sooner? Call {PHONE_DISPLAY}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="pmd-panel rounded-2xl p-7 md:p-8">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
            Full Name
          </label>
          <input
            required
            className="pmd-field"
            placeholder="Your name"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
            Phone Number
          </label>
          <input
            required
            type="tel"
            className="pmd-field"
            placeholder="(000) 000-0000"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
            Package
          </label>
          <select
            required
            className="pmd-field"
            value={form.packageType}
            onChange={(e) => update("packageType", e.target.value)}
          >
            <option value="" disabled>
              Select a package
            </option>
            {PACKAGE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
            Vehicle Size
          </label>
          <select
            required
            className="pmd-field"
            value={form.vehicleSize}
            onChange={(e) => update("vehicleSize", e.target.value)}
          >
            <option value="" disabled>
              Select vehicle size
            </option>
            {VEHICLE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
            Preferred Date
          </label>
          <input
            required
            type="date"
            className="pmd-field"
            value={form.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
            Available Window
          </label>
          <select
            required
            className="pmd-field"
            value={form.window}
            onChange={(e) => update("window", e.target.value)}
          >
            <option value="" disabled>
              Select a window
            </option>
            {WINDOW_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className="block text-xs uppercase tracking-wider pmd-gold mb-2">
          Special Requests or Notes
        </label>
        <textarea
          rows={4}
          className="pmd-field resize-none"
          placeholder="Tell us about your vehicle, problem areas, or anything else."
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </div>

      {createBooking.isError && (
        <p className="text-red-400 text-sm mt-4">
          Something went wrong. Please try again or call {PHONE_DISPLAY}.
        </p>
      )}

      <div className="mt-7 flex flex-col md:flex-row md:items-center gap-6">
        <button
          type="submit"
          disabled={createBooking.isPending}
          className="gold-bg text-black font-semibold uppercase tracking-wide px-8 py-3.5 rounded-full hover:brightness-110 transition disabled:opacity-60 shrink-0"
        >
          {createBooking.isPending ? "Submitting…" : "Submit Booking Request"}
        </button>
        <p className="text-xs leading-relaxed text-[var(--pmd-muted)]">
          <span className="pmd-gold font-semibold">
            Zero Online Deposits Required.
          </span>{" "}
          All appointments feature Payment on Arrival / In-Person. You do not pay a single
          dollar online. Review the final pristine results side-by-side with Enok, and
          settle up securely in person via cash, card, or check upon absolute 100%
          satisfaction.
        </p>
      </div>
    </form>
  );
}

function Booking() {
  return (
    <section id="book" className="py-20 md:py-24 border-t border-[var(--pmd-border)]">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center">
          <Eyebrow>Reserve Your Slot</Eyebrow>
          <SectionTitle>Request an Appointment</SectionTitle>
          <div className="gold-rule w-24 mx-auto mt-6" />
        </div>
        <div className="mt-12 space-y-8">
          <RulesBox />
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--pmd-border)] py-14">
      <div className="max-w-5xl mx-auto px-5 text-center">
        <img
          src="/images/logo.png"
          alt="Paradox Mobile Detailing"
          className="h-20 w-auto object-contain mx-auto"
        />
        <p className="font-display text-2xl gold-text mt-4 tracking-wide">
          PARADOX MOBILE DETAILING
        </p>
        <p className="text-sm text-[var(--pmd-muted)] mt-3">
          Owner-Operated by Enok DeLoach • Flawless Surface Precision Guaranteed
        </p>
        <div className="gold-rule w-40 mx-auto my-6" />
        <p className="text-sm text-[var(--pmd-text)]">
          Call or Text:{" "}
          <a
            href={`tel:${PHONE_TEL}`}
            className="pmd-gold hover:text-[var(--pmd-gold-bright)]"
          >
            {PHONE_DISPLAY}
          </a>{" "}
          |{" "}
          Email:{" "}
          <a
            href="mailto:info@paradoxmobiledetailing.com"
            className="pmd-gold hover:text-[var(--pmd-gold-bright)]"
          >
            info@paradoxmobiledetailing.com
          </a>
        </p>
      </div>
    </footer>
  );
}

function FloatingCall() {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      aria-label={`Call ${PHONE_DISPLAY}`}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full gold-bg text-black flex items-center justify-center shadow-lg pulse-ring hover:brightness-110 transition"
    >
      <PhoneIcon className="w-6 h-6" />
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-[var(--pmd-black)]">
      <Header />
      <main>
        <Hero />
        <About />
        <Results />
        <Services />
        <Areas />
        <Booking />
      </main>
      <Footer />
      <FloatingCall />
    </div>
  );
}

export default Index;
