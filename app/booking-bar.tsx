"use client";

// This file is a "client component": it runs in the browser, because the forms
// need to react when the visitor clicks the button.

import type { FormEvent } from "react";

// Opens WhatsApp with a ready-made message.
// "number" is digits only, with country code (example: 6281234567890).
function openWhatsApp(number: string, text: string) {
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand";

// Booking bar shown under the hero: service, doctor, date.
export function BookingBar({
  whatsapp,
  services,
  doctors,
}: {
  whatsapp: string;
  services: string[];
  doctors: string[];
}) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const service = String(data.get("service") ?? "");
    const doctor = String(data.get("doctor") ?? "");
    const date = String(data.get("date") ?? "");

    const lines = ["Hello, I would like to book a visit.", `Service: ${service}`];
    if (doctor) lines.push(`Doctor: ${doctor}`);
    if (date) lines.push(`Preferred date: ${date}`);
    openWhatsApp(whatsapp, lines.join("\n"));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-3xl border border-line bg-white p-4 shadow-xl shadow-ink/5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:p-5"
    >
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/60">Service</span>
        <select name="service" defaultValue={services[0]} className={fieldClass}>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/60">Doctor</span>
        <select name="doctor" defaultValue="" className={fieldClass}>
          <option value="">Any available doctor</option>
          {doctors.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/60">Preferred date</span>
        <input type="date" name="date" className={fieldClass} />
      </label>
      <button
        type="submit"
        className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark sm:col-span-2 lg:col-span-1"
      >
        Book via WhatsApp
      </button>
    </form>
  );
}

// Short message form shown in the contact section.
export function QuickMessage({ whatsapp }: { whatsapp: string }) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const message = String(data.get("message") ?? "");
    openWhatsApp(whatsapp, `Hello, my name is ${name}.\n${message}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-lg font-semibold">Send us a message</h3>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/60">Your name</span>
        <input type="text" name="name" required className={fieldClass} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-ink/60">How can we help?</span>
        <textarea name="message" rows={4} required className={fieldClass} />
      </label>
      <button
        type="submit"
        className="w-full rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand"
      >
        Send on WhatsApp
      </button>
    </form>
  );
}