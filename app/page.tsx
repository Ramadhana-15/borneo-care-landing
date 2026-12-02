import Image from "next/image";

// ============================================================
// EDIT HERE: hospital name, images, and content
// ============================================================
const HOSPITAL = "Borneo Care";

// Put your Canva exports in the /public folder, then write the file name here.
// Example: hero: "/hero.jpg". Leave "" to show a placeholder box.
const images = {
  hero: "",
  about: "",
};

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: "24/7", label: "Emergency" },
  { value: "40+", label: "Specialists" },
  { value: "15+", label: "Years of care" },
];

const services = [
  { icon: "🚑", title: "Emergency Care", text: "A 24/7 emergency unit with rapid triage and on-call specialists." },
  { icon: "🩺", title: "Outpatient Clinic", text: "Check-ups and consultations with experienced doctors, by appointment." },
  { icon: "🛏️", title: "Inpatient Care", text: "Comfortable rooms and attentive nursing for your recovery." },
  { icon: "🧪", title: "Laboratory", text: "Accurate tests with fast results for you and your doctor." },
  { icon: "🩻", title: "Radiology", text: "Modern imaging, including X-ray and ultrasound." },
  { icon: "💊", title: "Pharmacy", text: "In-house pharmacy so you can collect medicine before you go home." },
];

const features = [
  { title: "Experienced specialists", text: "A multidisciplinary team that works together on your care." },
  { title: "Modern equipment", text: "Up-to-date diagnostic and treatment technology." },
  { title: "Patient-first service", text: "Clear explanations, short waits, and a friendly welcome." },
  { title: "Insurance friendly", text: "BPJS and major private insurance accepted." },
];

const doctors = [
  { name: "Dr. Alya Pratama, Sp.A", role: "Pediatrics", days: "Mon - Thu, 09:00 - 14:00" },
  { name: "Dr. Raka Wijaya, Sp.PD", role: "Internal Medicine", days: "Mon - Fri, 10:00 - 16:00" },
  { name: "Dr. Maya Santoso, Sp.OG", role: "Obstetrics & Gynecology", days: "Tue - Sat, 09:00 - 13:00" },
  { name: "Dr. Dimas Hartono, Sp.B", role: "General Surgery", days: "Wed - Sat, 13:00 - 18:00" },
];

const steps = [
  { title: "Book your visit", text: "Call us or send a message to pick a time that suits you." },
  { title: "Bring your documents", text: "Your ID and insurance card. We handle the rest at the front desk." },
  { title: "See your doctor", text: "Get examined, get answers, and collect your medicine on site." },
];

const contactItems = [
  { label: "Address", value: "Jl. Contoh Raya No. 1, East Kalimantan, Indonesia" },
  { label: "Phone", value: "(0000) 000-0000" },
  { label: "Email", value: "hello@borneocare.example" },
  { label: "Hours", value: "Emergency 24/7 · Outpatient Mon - Sat, 08:00 - 20:00" },
];

// ============================================================
// Small reusable pieces
// ============================================================

// A rounded image box. Shows your image if "src" is filled, otherwise a placeholder.
function ImageSlot({ src, label, priority = false }: { src: string; label: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-teal-100 ring-1 ring-teal-200">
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
        <div className="grid h-full place-items-center px-6 text-center text-sm font-medium text-teal-700">
          {label} (put your image in /public)
        </div>
      )}
    </div>
  );
}

// Heading block used at the top of each section.
function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-slate-600">{text}</p>}
    </div>
  );
}

// ============================================================
// The page
// ============================================================
export default function Page() {
  return (
    <div id="top" className="bg-white text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2 text-lg font-bold text-teal-700">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-600 text-white">+</span>
            {HOSPITAL}
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-teal-700">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Book Appointment
            </a>
            {/* Mobile menu: plain HTML details/summary, no JavaScript needed */}
            <details className="relative md:hidden">
              <summary className="cursor-pointer list-none rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium">
                Menu
              </summary>
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100">
                    {link.label}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="bg-teal-50">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="mb-4 inline-block rounded-full bg-teal-100 px-4 py-1 text-sm font-semibold text-teal-700">
                Trusted healthcare in the heart of Borneo
              </p>
              <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
                Compassionate care, closer to home.
              </h1>
              <p className="mt-5 max-w-lg text-lg text-slate-600">
                From emergency response to everyday check-ups, our team is here for you and your family around the clock.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-full bg-teal-600 px-7 py-3 font-semibold text-white transition hover:bg-teal-700">
                  Book Appointment
                </a>
                <a href="#services" className="rounded-full border border-teal-600 px-7 py-3 font-semibold text-teal-700 transition hover:bg-teal-100">
                  Our Services
                </a>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dd className="text-2xl font-bold text-teal-700">{s.value}</dd>
                    <dt className="text-sm text-slate-500">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <ImageSlot src={images.hero} label={`${HOSPITAL} hero image`} priority />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-20 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <ImageSlot src={images.about} label={`About ${HOSPITAL}`} />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">About us</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Care that treats you like family</h2>
              <p className="mt-4 text-slate-600">
                {HOSPITAL} Hospital is built around one idea: good healthcare should feel welcoming, clear, and
                close to home. Our mission is to give every patient safe, honest, and attentive care.
              </p>
              <ul className="mt-6 space-y-3 text-slate-700">
                {[
                  "An experienced multidisciplinary team",
                  "Clean, comfortable, and safe facilities",
                  "Clear information and friendly service",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal-600 text-xs text-white">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-20 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="Our services"
              title="Everything you need, under one roof"
              text="Complete care for individuals and families, from emergencies to routine visits."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-50 text-2xl">{s.icon}</div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section className="bg-teal-700 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-200">Why choose us</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">The difference you will feel</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f) => (
                <div key={f.title} className="rounded-2xl bg-white/10 p-6">
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-teal-50">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DOCTORS */}
        <section id="doctors" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Our doctors" title="Meet the team" text="Experienced specialists, ready to listen." />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((d) => (
                <div key={d.name} className="rounded-2xl border border-slate-200 p-6 text-center">
                  {/* Replace this circle with a doctor photo later */}
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-teal-100 text-3xl font-bold text-teal-700">
                    {d.name.replace("Dr. ", "").charAt(0)}
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900">{d.name}</h3>
                  <p className="text-sm font-medium text-teal-600">{d.role}</p>
                  <p className="mt-2 text-sm text-slate-500">{d.days}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PATIENT INFORMATION */}
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Patient information" title="Your visit, made simple" />
            <ol className="grid gap-6 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-600 font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                <h3 className="font-semibold text-slate-900">Visiting hours</h3>
                <p className="mt-2 text-sm text-slate-600">Daily, 10:00 - 12:00 and 16:00 - 20:00.</p>
              </div>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                <h3 className="font-semibold text-slate-900">Insurance</h3>
                <p className="mt-2 text-sm text-slate-600">BPJS and major private insurance accepted. Please bring your card.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Contact" title="We are here to help" text="Call, write, or visit us. Our front desk will help you book." />
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-5 rounded-2xl border border-slate-200 p-6">
                {contactItems.map((c) => (
                  <div key={c.label}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-teal-600">{c.label}</p>
                    <p className="mt-1 text-slate-700">{c.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-between rounded-2xl bg-teal-600 p-8 text-white">
                <div>
                  <h3 className="text-2xl font-bold">Need help right now?</h3>
                  <p className="mt-2 text-teal-50">Our emergency line is open 24 hours a day, every day.</p>
                </div>
                <a href="tel:0000000000" className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-center font-semibold text-teal-700 transition hover:bg-teal-50">
                  Call emergency line
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-900 py-10 text-center text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} {HOSPITAL} Hospital. All rights reserved.
        </p>
        <p className="mt-2">This is a fictional hospital created for portfolio purposes.</p>
      </footer>
    </div>
  );
}