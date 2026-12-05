import Image from "next/image";
import {
  Activity,
  Ambulance,
  ArrowRight,
  ArrowUpRight,
  Baby,
  CalendarDays,
  Check,
  FlaskConical,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  Star,
  Stethoscope,
} from "lucide-react";

// ============================================================
// EDIT HERE: name, contact, images, and content
// Colors are in app/globals.css
// ============================================================
const HOSPITAL = "Borneo Care";
const PHONE = "(0000) 000-0000";
const EMERGENCY = "(0000) 911-000";

// Put your images in the /public folder and write the file name here
// (example: hero: "/hero.jpg"). Leave "" to show a placeholder.
// logo: a square icon, for example "/logo-icon.png" ("" shows the green "+" box).
const images = {
  logo: "/logo-icon.png",
  hero: "/hero.jpg",
  why: "/about.jpg",
};

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const badges = [
  { icon: Activity, label: "24/7 Emergency" },
  { icon: ShieldCheck, label: "Licensed doctors" },
  { icon: CalendarDays, label: "Easy rescheduling" },
];

const services = [
  { icon: Stethoscope, title: "General Consultation", text: "Routine check-ups and personal health advice from our general physicians." },
  { icon: Ambulance, title: "Emergency Care", text: "A 24/7 emergency unit with quick triage and a ready critical care team." },
  { icon: HeartPulse, title: "Cardiology", text: "Heart screening, treatment, and long-term care for a healthier heart." },
  { icon: Baby, title: "Pediatrics", text: "Gentle care for babies, children, and teenagers as they grow." },
  { icon: FlaskConical, title: "Laboratory", text: "Reliable tests with fast results delivered straight to your doctor." },
  { icon: Scissors, title: "Surgery", text: "Modern operating rooms and experienced surgeons for safer procedures." },
];

const checklist = [
  "Patient-first care with clear explanations",
  "Experienced, licensed specialists",
  "Modern diagnostic and treatment facilities",
];

const stats = [
  { value: "50+", label: "Doctors" },
  { value: "10k+", label: "Patients" },
  { value: "15+", label: "Years of care" },
];

const doctors = [
  { name: "Dr. Alya Pratama", role: "Pediatrician", rating: "4.9", years: "9+", image: "/doctor-alya.jpg" },
  { name: "Dr. Raka Wijaya", role: "Internal Medicine", rating: "4.8", years: "14+", image: "/doctor-raka.jpg" },
  { name: "Dr. Maya Santoso", role: "Obstetrics & Gynecology", rating: "5.0", years: "10+", image: "/doctor-maya.jpg" },
  { name: "Dr. Dimas Hartono", role: "Surgeon", rating: "4.9", years: "8+", image: "/doctor-dimas.jpg" },
];

const contactItems = [
  { icon: MapPin, value: "Jl. Contoh Raya No. 1, East Kalimantan, Indonesia" },
  { icon: Phone, value: PHONE },
  { icon: Mail, value: "hello@borneocare.example" },
];

// ============================================================
// Small reusable pieces
// ============================================================

// The logo icon, used in the navbar and the footer.
// Shows your image if images.logo is filled, otherwise the green "+" box.
function Logo() {
  return images.logo ? (
    <Image src={images.logo} alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
  ) : (
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">+</span>
  );
}

// A rounded image box. Shows your image if "src" is filled, otherwise a placeholder.
function ImageSlot({
  src,
  label,
  className = "aspect-[4/5]",
  priority = false,
}: {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-mint ring-1 ring-line ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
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

// Small rounded label above a heading, like "Our Services".
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand-dark">
      {children}
    </span>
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
          <a href="#top" className="flex items-center gap-2 text-lg font-bold">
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
            <span className="hidden items-center gap-2 rounded-full bg-mint px-3 py-1.5 text-xs font-medium text-brand-dark lg:flex">
              <Phone className="h-3.5 w-3.5" /> {PHONE}
            </span>
            <a
              href="#contact"
              className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark sm:px-5 sm:text-sm"
            >
              Book Appointment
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
        {/* HERO: text on the left, image with floating cards on the right */}
        <section className="pb-20 pt-12 sm:pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <Chip>Trusted by thousands of families</Chip>
              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-6xl">
                Healthcare that
                <span className="block text-brand underline decoration-brand/30 decoration-4 underline-offset-8">
                  feels like home
                </span>
              </h1>
              <p className="mt-6 max-w-md text-lg text-ink/60">
                Experienced doctors, modern facilities, and a team that listens. Everything you need, close to home.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Book Appointment <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold transition hover:border-brand hover:text-brand"
                >
                  Explore Services
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-3">
                {badges.map((b) => (
                  <li
                    key={b.label}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-xs font-medium text-ink/70"
                  >
                    <b.icon className="h-4 w-4 text-brand" /> {b.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <ImageSlot src={images.hero} label={`${HOSPITAL} hero image`} className="aspect-[4/5]" priority />

              {/* Floating cards: shown on top of the image */}
              <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-brand" /> Live Support
              </span>
              <div className="absolute left-3 top-16 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lg sm:-left-6 sm:top-10">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-brand">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-ink/60">Next available</p>
                  <p className="text-sm font-semibold">Today, 2:30 PM</p>
                </div>
              </div>
              <a
                href="#contact"
                className="absolute right-3 top-1/2 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg sm:-right-4"
              >
                Book Now
              </a>
              <div className="absolute bottom-4 right-3 max-w-[15rem] rounded-2xl bg-white p-4 shadow-lg sm:-right-4">
                <div className="flex items-center gap-1 text-xs font-semibold">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="ml-1">4.9</span>
                </div>
                <p className="mt-2 text-xs text-ink/70">“The doctors really took the time to listen.”</p>
                <p className="mt-1 text-xs font-semibold">Sarah M.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-20 bg-mist py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Chip>Our Services</Chip>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Complete care for <span className="text-brand">you and your family</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm text-ink/60">
                Our departments work side by side so you get the right care without running from place to place.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="group rounded-2xl border border-line bg-white p-6 transition hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-brand">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink/50 transition group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/60">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT / WHY US */}
        <section id="about" className="scroll-mt-20 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div className="relative">
              <ImageSlot src={images.why} label="About image" className="aspect-[4/5]" />
              <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lg">
                <div className="flex -space-x-2">
                  {["A", "R", "M"].map((letter) => (
                    <span
                      key={letter}
                      className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-mint text-xs font-bold text-brand-dark"
                    >
                      {letter}
                    </span>
                  ))}
                </div>
                <p className="max-w-[9rem] text-xs text-ink/70">Families joined our care program this month</p>
              </div>
            </div>
            <div>
              <Chip>Why Choose Us</Chip>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Care you can trust, <span className="text-brand">for every patient</span>
              </h2>
              <p className="mt-4 text-ink/60">
                {HOSPITAL} blends modern medicine with a warm, human touch, because good care is about more than
                treatment. It is about feeling heard.
              </p>
              <ul className="mt-6 space-y-3">
                {checklist.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-line bg-mist p-4">
                    <p className="text-2xl font-bold text-brand">{s.value}</p>
                    <p className="text-xs text-ink/60">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DOCTORS */}
        <section id="doctors" className="scroll-mt-20 pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <Chip>Our Specialists</Chip>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Meet the <span className="text-brand">doctors</span>
                </h2>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:border-brand hover:text-brand"
              >
                View All Doctors <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((d) => (
                <article key={d.name}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mint">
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
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {d.rating}
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white">
                      {d.years} years
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-brand">{d.role}</p>
                  <h3 className="font-semibold">{d.name}</h3>
                  <a
                    href="#contact"
                    className="mt-3 flex items-center justify-center gap-2 rounded-full bg-mint py-2.5 text-sm font-medium text-brand-dark transition hover:bg-brand hover:text-white"
                  >
                    View Profile <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section id="contact" className="scroll-mt-20 px-4 pb-20 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 rounded-3xl bg-[linear-gradient(135deg,var(--color-brand),var(--color-brand-dark))] px-6 py-12 text-white sm:px-12 sm:py-14">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                <span className="h-2 w-2 rounded-full bg-white" /> Available 24/7
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Need to see a doctor?</h2>
              <p className="mt-4 text-white/80">
                Book your visit in a few minutes, and our team will take care of the rest.
              </p>
            </div>
            <div className="flex flex-col items-start gap-5">
              <a
                href={`tel:${PHONE.replace(/[^0-9]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-dark transition hover:bg-white/90"
              >
                Book Appointment <ArrowRight className="h-4 w-4" />
              </a>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-white/70">Emergency hotline</p>
                  <p className="font-semibold">{EMERGENCY}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-forest text-white/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-1">
            <a href="#top" className="flex items-center gap-2 text-lg font-bold text-white">
              <Logo />
              {HOSPITAL}
            </a>
            <p className="mt-4 text-sm">Compassionate, modern healthcare for every family.</p>
            <ul className="mt-5 space-y-3 text-sm">
              {contactItems.map((c) => (
                <li key={c.value} className="flex items-start gap-2">
                  <c.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {c.value}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>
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
          <div>
            <h3 className="font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <a href="#services" className="transition hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Stay informed</h3>
            <p className="mt-4 text-sm">Health tips and hospital news, sent to your inbox.</p>
            {/* Front-end only for now: it does not send data anywhere yet */}
            <form action="#" className="mt-4 flex items-center gap-2 rounded-full bg-white/10 p-1.5">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="w-full min-w-0 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/50"
              />
              <button type="submit" className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white">
                Subscribe
              </button>
            </form>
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