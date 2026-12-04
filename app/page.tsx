import Image from "next/image";

// ============================================================
// EDIT HERE: name, images, and content
// ============================================================
const HOSPITAL = "Borneo Care";

// Put your Canva exports in the /public folder and write the file name here
// (example: hero: "/hero.jpg"). Leave "" to show a placeholder box.
const images = {
  hero: "",
  aboutOne: "",
  aboutTwo: "",
  process: "",
};

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Contact", href: "#contact" },
];

// "tint" is the pastel background color of each card
const specialties = [
  { icon: "🚑", title: "Emergency Care", text: "A 24/7 emergency unit with rapid triage and on-call specialists.", tint: "bg-orange-50" },
  { icon: "🧸", title: "Pediatrics", text: "Gentle, child-friendly care from newborn check-ups to teen years.", tint: "bg-sky-50" },
  { icon: "🌸", title: "Women's Health", text: "Caring support for every stage, from check-ups to maternity.", tint: "bg-rose-50" },
  { icon: "🦴", title: "Orthopedics", text: "Bone, joint, and sports injury care with a clear recovery plan.", tint: "bg-emerald-50" },
  { icon: "🔬", title: "Laboratory & Imaging", text: "Accurate tests and modern imaging with fast results.", tint: "bg-indigo-50" },
];

const aboutStats = [
  { value: "1,200+", label: "Patients served" },
  { value: "3,500+", label: "Treatments completed" },
];

const features = [
  { title: "Experienced specialists", text: "A multidisciplinary team that works together on your care." },
  { title: "Modern equipment", text: "Up-to-date diagnostic and treatment technology." },
  { title: "Patient-first service", text: "Clear explanations, short waits, and a friendly welcome." },
  { title: "Insurance friendly", text: "BPJS and major private insurance accepted." },
];

const steps = [
  { title: "Book your visit", text: "Call us or send a message to pick a time that suits you." },
  { title: "Bring your documents", text: "Your ID and insurance card. We handle the rest at the front desk." },
  { title: "See your doctor", text: "Get examined, get answers, and collect your medicine on site." },
];

const doctors = [
  { name: "Dr. Alya Pratama, Sp.A", role: "Pediatrics", days: "Mon - Thu, 09:00 - 14:00" },
  { name: "Dr. Raka Wijaya, Sp.PD", role: "Internal Medicine", days: "Mon - Fri, 10:00 - 16:00" },
  { name: "Dr. Maya Santoso, Sp.OG", role: "Obstetrics & Gynecology", days: "Tue - Sat, 09:00 - 13:00" },
  { name: "Dr. Dimas Hartono, Sp.B", role: "General Surgery", days: "Wed - Sat, 13:00 - 18:00" },
];

const testimonials = [
  { quote: "The staff took the time to listen, and I always knew what was happening next.", name: "Rina S.", role: "Teacher" },
  { quote: "Short waiting time and very friendly nurses. My whole family now comes here.", name: "Budi H.", role: "Retiree" },
  { quote: "Everything was clearly explained, from the doctor visit to the pharmacy.", name: "Sari M.", role: "Mother of two" },
];

const posts = [
  { category: "Health Tips", date: "December 1, 2026", title: "Simple habits for a healthier heart", image: "" },
  { category: "Patient Guide", date: "November 20, 2026", title: "What to bring for your first hospital visit", image: "" },
  { category: "Family Care", date: "November 8, 2026", title: "Questions to ask at your child's check-up", image: "" },
];

const contactItems = [
  { label: "Address", value: "Jl. Contoh Raya No. 1, East Kalimantan, Indonesia" },
  { label: "Phone", value: "(0000) 000-0000" },
  { label: "Email", value: "hello@borneocare.example" },
  { label: "Hours", value: "Emergency 24/7 · Outpatient Mon - Sat, 08:00 - 20:00" },
];

// Style shared by the booking form fields
const fieldClass =
  "w-full rounded-full border border-white/40 bg-transparent px-5 py-3 text-sm text-white outline-none placeholder:text-teal-100 focus:border-white [color-scheme:dark]";

// ============================================================
// Small reusable pieces
// ============================================================

// A rounded image box. Shows your image if "src" is filled, otherwise a placeholder.
// "className" sets the shape, for example "aspect-[4/3]".
function ImageSlot({
  src,
  label,
  className = "aspect-[4/3]",
  priority = false,
}: {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-teal-100 ring-1 ring-teal-200 ${className}`}>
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
        <div className="grid h-full place-items-center px-4 text-center text-xs font-medium text-teal-700 sm:text-sm">
          {label}
        </div>
      )}
    </div>
  );
}

// Heading block used at the top of sections.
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
              className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-700 sm:px-5 sm:text-sm"
            >
              Book Appointment →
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
        {/* HERO: centered headline, then a wide photo */}
        <section className="pb-16 pt-14 sm:pt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-6xl">
                Healthcare that feels like home
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
                From emergency response to everyday check-ups, our team is here for you and your family around the clock.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-block rounded-full bg-teal-600 px-8 py-3.5 font-semibold text-white transition hover:bg-teal-700"
              >
                Start a Checkup Now →
              </a>
            </div>
            <ImageSlot
              src={images.hero}
              label={`${HOSPITAL} hero image (wide, put your image in /public)`}
              className="mt-12 aspect-[4/3] sm:aspect-[21/9]"
              priority
            />
          </div>
        </section>

        {/* SERVICES: heading in the first cell, pastel cards in the rest */}
        <section id="services" className="scroll-mt-20 pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col justify-center sm:col-span-2 lg:col-span-1">
                <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">Services</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                  Complete care, right nearby
                </h2>
              </div>
              {specialties.map((s) => (
                <div key={s.title} className={`rounded-2xl p-6 ${s.tint}`}>
                  {/* Replace the emoji with your own illustration later */}
                  <div className="text-5xl">{s.icon}</div>
                  <h3 className="mt-10 text-xl font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT: soft panel, two staggered photos, years badge */}
        <section id="about" className="scroll-mt-20 px-4 pb-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl bg-teal-50 p-6 sm:p-10 lg:grid-cols-2">
            <div className="relative grid grid-cols-2 gap-4 pb-8">
              <ImageSlot src={images.aboutOne} label="About photo 1" className="mt-10 aspect-[3/4]" />
              <ImageSlot src={images.aboutTwo} label="About photo 2" className="aspect-[3/4]" />
              <div className="absolute bottom-0 left-1/2 grid h-24 w-24 -translate-x-1/2 place-items-center rounded-full bg-white text-center shadow-md">
                <span className="text-xl font-bold text-teal-700">
                  15+
                  <span className="block text-[10px] font-medium uppercase text-slate-500">years</span>
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">Who we are</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">About {HOSPITAL}</h2>
              <p className="mt-4 text-slate-600">
                Our dedicated team of healthcare professionals works closely with you to understand your needs and
                build a care plan that fits your life.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-block rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Book a visit →
              </a>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {aboutStats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <p className="text-2xl font-bold text-teal-700">{s.value}</p>
                    <p className="text-sm text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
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

        {/* PROCESS: three steps next to a photo */}
        <section className="py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Your visit, made simple</h2>
              <ol className="mt-8 divide-y divide-slate-200">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4 py-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-100 font-bold text-teal-700">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a
                href="#contact"
                className="mt-6 inline-block rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Start a Checkup Now →
              </a>
            </div>
            <ImageSlot src={images.process} label="Process photo" className="aspect-[4/5]" />
          </div>
        </section>

        {/* DOCTORS */}
        <section id="doctors" className="scroll-mt-20 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Our doctors" title="Meet the team" text="Experienced specialists, ready to listen." />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((d) => (
                <div key={d.name} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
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

        {/* TESTIMONIALS */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-orange-50 px-6 py-14 sm:px-10">
            <SectionTitle eyebrow="Testimonials" title="What patients are saying" />
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl bg-white p-6 shadow-sm">
                  <blockquote className="italic text-slate-700">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-slate-900">{t.name}</span>
                    <span className="text-slate-500"> · {t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG */}
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Recent articles" title="Insight from our doctors" />
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((p) => (
                <article key={p.title}>
                  <ImageSlot src={p.image} label="Article image" className="aspect-[4/3]" />
                  <p className="mt-4 text-xs text-slate-500">
                    <span className="font-semibold text-teal-600">{p.category}</span> · {p.date}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{p.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BOOKING: big colored call to action with a form */}
        <section id="contact" className="scroll-mt-20 px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-teal-600 px-6 py-12 text-white sm:px-14 sm:py-16">
            <h2 className="text-center text-4xl font-bold sm:text-6xl">Book Appointment</h2>
            <p className="mt-10 font-semibold">Book your appointment today</p>
            {/* This form is front-end only for now: it does not send data anywhere yet */}
            <form action="#" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <input type="text" name="name" placeholder="Your name" aria-label="Your name" className={fieldClass} />
              <input type="email" name="email" placeholder="Your email" aria-label="Your email" className={fieldClass} />
              <input type="date" name="date" aria-label="Date" className={fieldClass} />
              <input type="time" name="time" aria-label="Time" className={fieldClass} />
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
              >
                Submit Now →
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-600">+</span>
              {HOSPITAL}
            </a>
            <ul className="mt-6 space-y-3 text-sm">
              {contactItems.map((c) => (
                <li key={c.label}>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-teal-400">{c.label}</span>
                  {c.value}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Quick links</h3>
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
            <h3 className="font-semibold text-white">For patients</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="#contact" className="transition hover:text-white">Book an appointment</a></li>
              <li><a href="#contact" className="transition hover:text-white">Insurance and BPJS</a></li>
              <li><a href="#contact" className="transition hover:text-white">Visiting hours</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} {HOSPITAL} Hospital. All rights reserved.
          </p>
          <p className="mt-1">This is a fictional hospital created for portfolio purposes.</p>
        </div>
      </footer>
    </div>
  );
}