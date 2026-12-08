import Image from "next/image";
import {
  Ambulance,
  ArrowUpRight,
  Baby,
  Check,
  Clock,
  FlaskConical,
  Heart,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Stethoscope,
} from "lucide-react";
import { BookingBar, QuickMessage } from "./booking-bar";

// ============================================================
// EDIT HERE: name, contact, images, and content
// Colors are in app/globals.css
// ============================================================
const HOSPITAL = "Borneo Care";
const PHONE = "(0000) 000-0000";
const EMERGENCY = "(0000) 911-000";
// WhatsApp number: digits only, with country code. Example: "6281234567890"
const WHATSAPP = "6200000000000";

// Serif style for big headlines (font is loaded in layout.tsx)
const display = "[font-family:var(--font-dm-serif)] font-normal";

// Put your images in the /public folder and write the file name here.
// Leave "" to show a placeholder.
const images = {
  logo: "/logo-icon.png",
  hero: "/hero.jpg",
  why: "/about.jpg",
};

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Care", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#booking" },
];

const perks = ["Clear explanations", "Indonesian and English", "BPJS and insurance accepted"];

// Small cards next to the big emergency card
const smallServices = [
  { icon: Stethoscope, title: "General care", text: "Check-ups and everyday health questions, answered without hurry." },
  { icon: Baby, title: "Children", text: "Calm, playful care for babies, kids, and teenagers." },
  { icon: Heart, title: "Women", text: "Support through every stage, from routine visits to maternity." },
  { icon: HeartPulse, title: "Heart", text: "Screening and long-term care for a healthy heart." },
];

// Wide cards on the bottom row
const wideServices = [
  { icon: FlaskConical, title: "Laboratory and imaging", text: "Clear results, delivered quickly to you and your doctor.", tone: "bg-mint" },
  { icon: Scissors, title: "Surgery", text: "Experienced surgeons and modern operating rooms for safer procedures.", tone: "bg-sand" },
];

const serviceNames = [
  "General care",
  "Children",
  "Women",
  "Heart",
  "Laboratory and imaging",
  "Surgery",
  "Emergency care",
];

const aboutStats = [
  { value: "7", label: "Departments" },
  { value: "2011", label: "Opened" },
  { value: "24 h", label: "Emergency unit" },
];

const doctors = [
  { name: "Dr. Alya Pratama", role: "Pediatrician", days: "Mon - Thu, 09:00 - 14:00", image: "/doctor-alya.jpg" },
  { name: "Dr. Raka Wijaya", role: "Internal Medicine", days: "Mon - Fri, 10:00 - 16:00", image: "/doctor-raka.jpg" },
  { name: "Dr. Maya Santoso", role: "Obstetrics and Gynecology", days: "Tue - Sat, 09:00 - 13:00", image: "/doctor-maya.jpg" },
  { name: "Dr. Dimas Hartono", role: "Surgeon", days: "Wed - Sat, 13:00 - 18:00", image: "/doctor-dimas.jpg" },
];

const contactItems = [
  { icon: Phone, label: "Call us", value: PHONE },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with our front desk" },
  { icon: MapPin, label: "Visit us", value: "Jl. Contoh Raya No. 1, East Kalimantan, Indonesia" },
  { icon: Mail, label: "Email", value: "hello@borneocare.example" },
];

const hours = [
  { label: "Emergency", value: "24 hours, every day" },
  { label: "Outpatient", value: "Mon - Sat, 08:00 - 20:00" },
  { label: "Visiting", value: "Daily, 10:00 - 12:00 and 16:00 - 20:00" },
];

// Turns "(0000) 911-000" into "tel:0000911000"
const tel = (n: string) => `tel:${n.replace(/[^0-9+]/g, "")}`;

// ============================================================
// Small reusable pieces
// ============================================================

// The logo icon, used in the navbar and the footer.
function Logo() {
  return images.logo ? (
    <Image src={images.logo} alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
  ) : (
    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white">+</span>
  );
}

// An image box. Shows your image if "src" is filled, otherwise a placeholder.
// "className" sets the shape (rounded corners, aspect ratio).
function ImageSlot({
  src,
  label,
  className = "",
  priority = false,
}: {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-mint ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="grid h-full place-items-center px-4 text-center text-sm font-medium text-brand-dark">
          {label}
        </div>
      )}
    </div>
  );
}

// ============================================================
// The page
// ============================================================
export default function Page() {
  return (
    <div id="top" className="overflow-x-clip bg-white text-ink">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-bold">
            <Logo />
            {HOSPITAL}
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-ink/70 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-brand">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={tel(PHONE)} className="hidden items-center gap-2 text-sm font-medium text-ink/70 lg:flex">
              <Phone className="h-4 w-4 text-brand" /> {PHONE}
            </a>
            <a
              href="#booking"
                  className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:block"
              >
                Book a visit
              </a>
            {/* Mobile menu: plain HTML details/summary, no JavaScript needed */}
            <details className="relative md:hidden">
              <summary className="cursor-pointer list-none rounded-lg border border-line px-3 py-2 text-xs font-medium">
                Menu
              </summary>
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-line bg-white p-2 shadow-lg">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-mint">
                    {link.label}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        {/* HERO: headline on the left, arch-shaped image on the right, booking bar below */}
        <section className="pb-20 pt-10 sm:pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-clay">
                <Clock className="h-4 w-4" /> Open 24 hours, East Kalimantan
              </p>
              <h1 className={`${display} mt-5 text-5xl leading-[1.05] sm:text-7xl`}>
                Care <span className="italic text-brand">rooted in Borneo</span>, close to every family.
              </h1>
              <p className="mt-6 max-w-lg text-lg text-ink/60">
                Friendly specialists, clear answers, and a hospital that is ready when you need it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#booking"
                  className="rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Book a visit
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-ink/15 px-7 py-3.5 text-sm font-semibold transition hover:border-brand hover:text-brand"
                >
                  See our care
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
                {perks.map((p) => (
                  <li key={p} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-brand" /> {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <ImageSlot
                src={images.hero}
                label={`${HOSPITAL} hero image`}
                className="aspect-[4/5] rounded-t-[999px] rounded-b-3xl ring-1 ring-line"
                priority
              />
              {/* Two floating cards on top of the image */}
              <div className="absolute -left-3 bottom-12 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lg sm:-left-8">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-brand">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-ink/60">Emergency unit</p>
                  <p className="text-sm font-semibold">Open 24 hours</p>
                </div>
              </div>
              <div className="absolute -right-2 top-14 hidden rounded-2xl bg-forest px-4 py-3 text-white shadow-lg sm:-right-6 sm:block">
                <p className="text-xs text-white/70">No appointment needed</p>
                <p className="text-sm font-semibold">Walk-ins welcome</p>
              </div>
            </div>
          </div>

          {/* Booking bar: opens WhatsApp with the chosen details */}
          <div className="mx-auto mt-14 max-w-5xl px-4 sm:px-6">
            <BookingBar whatsapp={WHATSAPP} services={serviceNames} doctors={doctors.map((d) => d.name)} />
          </div>
        </section>

        {/* SERVICES: bento grid, one big card plus smaller ones */}
        <section id="services" className="scroll-mt-20 pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="text-sm font-semibold text-clay">What we do</p>
                <h2 className={`${display} mt-2 text-4xl sm:text-5xl`}>Care for every stage of life</h2>
              </div>
              <p className="max-w-md text-ink/60 lg:justify-self-end">
                Seven departments under one roof, so you are never sent from place to place to get answers.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Big card: emergency */}
              <div className="flex flex-col justify-between rounded-3xl bg-forest p-8 text-white sm:col-span-2 lg:row-span-2">
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                    <Ambulance className="h-6 w-6" />
                  </span>
                  <h3 className={`${display} mt-6 text-3xl sm:text-4xl`}>Emergency care, any hour</h3>
                  <p className="mt-3 max-w-sm text-white/70">
                    Our emergency unit never closes. Triage starts the moment you arrive, with specialists on call.
                  </p>
                </div>
                <a href={tel(EMERGENCY)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sand">
                  <Phone className="h-4 w-4" /> Emergency line {EMERGENCY}
                </a>
              </div>

              {/* Small cards */}
              {smallServices.map((s) => (
                <div
                  key={s.title}
                  className="rounded-3xl border border-line bg-white p-6 transition hover:border-brand/40 hover:shadow-md"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-brand">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-ink/60">{s.text}</p>
                </div>
              ))}

              {/* Wide cards */}
              {wideServices.map((s) => (
                <div key={s.title} className={`flex items-start gap-5 rounded-3xl p-6 sm:col-span-2 ${s.tone}`}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-brand">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-ink/60">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT: our story, image on the right */}
        <section id="about" className="scroll-mt-20 px-4 pb-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] bg-sand p-6 sm:p-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-clay">Our story</p>
              <h2 className={`${display} mt-2 text-4xl sm:text-5xl`}>A hospital grown from the heart of Borneo</h2>
              <p className="mt-5 text-ink/70">
                {HOSPITAL} began with a simple promise: no family should have to travel far for good medical care.
                Today our team welcomes patients from the city and from villages along the river, in Indonesian and
                in English.
              </p>
              <p className="mt-4 text-ink/70">
                We take our time to listen, explain, and follow up, because good care is more than treatment.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-sand-deep pt-6">
                {aboutStats.map((s) => (
                  <div key={s.label}>
                    <p className={`${display} text-3xl`}>{s.value}</p>
                    <p className="mt-1 text-xs text-ink/60">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <ImageSlot src={images.why} label="About image" className="aspect-[4/5] rounded-3xl" />
          </div>
        </section>

        {/* DOCTORS: name sits on top of the photo */}
        <section id="doctors" className="scroll-mt-20 pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10">
              <p className="text-sm font-semibold text-clay">Our specialists</p>
              <h2 className={`${display} mt-2 text-4xl sm:text-5xl`}>Doctors who take the time</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((d) => (
                <article key={d.name} className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-mint">
                  {d.image ? (
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-6xl font-bold text-brand/30">
                      {d.name.replace("Dr. ", "").charAt(0)}
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(15,46,36,0.9),transparent)] p-5 pt-16 text-white">
                    <p className="text-xs font-medium text-white/70">{d.role}</p>
                    <h3 className="text-lg font-semibold">{d.name}</h3>
                    <p className="mt-1 text-xs text-white/70">{d.days}</p>
                  </div>
                  <a
                    href="#booking"
                    aria-label={`Book with ${d.name}`}
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink transition hover:bg-brand hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT: text on the left, short message form on the right */}
        <section id="booking" className="scroll-mt-20 px-4 pb-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-mint p-6 sm:p-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-clay">Get in touch</p>
              <h2 className={`${display} mt-2 text-4xl sm:text-5xl`}>Ready when you are</h2>
              <p className="mt-4 max-w-md text-ink/70">
                Tell us what you need and our front desk will reply with the best time to see you.
              </p>
              <ul className="mt-8 space-y-5">
                {contactItems.map((c) => (
                  <li key={c.label} className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-brand">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink/60">{c.label}</p>
                      <p className="font-medium">{c.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <QuickMessage whatsapp={WHATSAPP} />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-forest text-white/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Logo />
              {HOSPITAL}
            </a>
            <p className="mt-4 max-w-xs text-sm">Friendly, modern healthcare for every family in East Kalimantan.</p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
          <div>
            <h3 className="font-semibold text-white">Opening hours</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {hours.map((h) => (
                <li key={h.label}>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-sand">{h.label}</span>
                  {h.value}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
          <p>
            © 2026 {HOSPITAL} Hospital. All rights reserved.
          </p>
          <p className="mt-1">This is a fictional hospital created for portfolio purposes.</p>
        </div>
      </footer>
    </div>
  );
}