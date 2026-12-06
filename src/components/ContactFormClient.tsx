"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { CLUB_INFO } from "@/data/club";

interface FormState {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  inquiryType: "Membership Inquiry",
  subject: "",
  message: "",
  website: "",
};

export function ContactFormClient() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "mailto">(
    "idle"
  );
  const [error, setError] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus("sent");
        setForm(INITIAL_STATE);
        return;
      }
    } catch {
      // Static local preview or Pages Function not configured — fall back to mailto
    }

    const emailSubject = encodeURIComponent(
      form.subject.trim() ||
        `[${form.inquiryType}] Website enquiry from ${form.name.trim()}`
    );
    const emailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${
        form.phone || "N/A"
      }\nTopic: ${form.inquiryType}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${CLUB_INFO.email}?subject=${emailSubject}&body=${emailBody}`;
    setStatus("mailto");
  }

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl font-extrabold text-rotary-royal">
              Send us a message
            </h2>
            <p className="mt-1 text-sm text-rotary-charcoal">
              Fields marked with <span className="text-red-600">*</span> are
              required.
            </p>

            {status === "sent" && (
              <div
                className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-bold">Thank you for reaching out!</p>
                  <p className="mt-0.5">
                    Your message has been delivered to {CLUB_INFO.name}. Our
                    club secretary or leadership team will respond shortly.
                  </p>
                </div>
              </div>
            )}

            {status === "mailto" && (
              <div
                className="mt-6 flex items-start gap-3 rounded-xl border border-rotary-azure/30 bg-rotary-mist p-4 text-sm text-rotary-royal"
                role="status"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-rotary-azure" />
                <div>
                  <p className="font-bold">Opening your email client</p>
                  <p className="mt-0.5">
                    Your draft has been prepared for{" "}
                    <a
                      href={`mailto:${CLUB_INFO.email}`}
                      className="font-semibold underline"
                    >
                      {CLUB_INFO.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800"
                role="alert"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {/* Honeypot field for bot prevention */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider text-rotary-royal"
                  >
                    Full name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-rotary-slate focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-rotary-royal"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-rotary-slate focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-rotary-royal"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-rotary-slate focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-xs font-bold uppercase tracking-wider text-rotary-royal"
                  >
                    Inquiry topic
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={form.inquiryType}
                    onChange={(e) =>
                      setForm({ ...form, inquiryType: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-rotary-slate focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
                  >
                    <option>Membership Inquiry</option>
                    <option>Project Partnership</option>
                    <option>Twin Club / Visiting Rotarian</option>
                    <option>General Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-bold uppercase tracking-wider text-rotary-royal"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="How can we help?"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-rotary-slate focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-rotary-royal"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us a bit about yourself, your project idea, or your question..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-rotary-slate focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-rotary-royal px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-rotary-royal-dark disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-rotary-mist p-6 shadow-card sm:p-8">
            <span className="rotary-kicker">Direct Channels</span>
            <h2 className="mt-3 text-2xl font-extrabold text-rotary-royal">
              Reach us directly
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-rotary-charcoal">
              Prefer reaching out directly by phone or email? Contact our club
              leadership anytime.
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5 rounded-xl bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-rotary-azure" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${CLUB_INFO.email}`}
                    className="mt-0.5 block break-all text-sm font-bold text-rotary-royal hover:underline"
                  >
                    {CLUB_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl bg-white p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-rotary-azure" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <a
                    href={CLUB_INFO.phoneHref}
                    className="mt-0.5 block text-sm font-bold text-rotary-royal hover:underline"
                  >
                    {CLUB_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rotary-azure" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Club Details
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-rotary-royal">
                    {CLUB_INFO.name}
                  </p>
                  <p className="text-xs text-rotary-charcoal">
                    {CLUB_INFO.district} &middot; Club ID {CLUB_INFO.clubId}
                  </p>
                  <p className="text-xs text-slate-500">{CLUB_INFO.location}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
