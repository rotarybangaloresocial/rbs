"use client";

import { FormEvent, useState } from "react";

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || "";

const COMMITMENT_OPTIONS = [
  "Daily 20-minute online practice on Zoom, Monday to Saturday (6 AM or 8 PM), 14 Dec to 9 Jan",
  "Online Impact Practice Rooms on Sun 20 Dec and Sun 3 Jan, 6:30 to 7:15 AM",
  "In-person Impact Practice Rooms at Koramangala Club on Sun 27 Dec and Sun 10 Jan (90 minutes, time to be confirmed)",
  "Presenting my 5-minute Rotary story at Rotary Story Night, Wed 13 Jan, 6 to 8 PM, Koramangala Club",
];

type IntentOption =
  | "Register for the first batch"
  | "I'd like to know more before registering";

type PaidOption =
  | "Yes, I have paid"
  | "Not yet, I will pay shortly using the QR or bank details above";

export function RegistrationFormStep() {
  const [step, setStep] = useState<"route" | "register" | "inquiry" | "done">(
    "route"
  );
  const [intent, setIntent] = useState<IntentOption | "">("");

  // Registration fields
  const [fullName, setFullName] = useState("");
  const [rotaryClub, setRotaryClub] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [paidStatus, setPaidStatus] = useState<PaidOption | "">("");
  const [commitments, setCommitments] = useState<string[]>([]);

  // Inquiry-only field
  const [question, setQuestion] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function clearForm() {
    setIntent("");
    setFullName("");
    setRotaryClub("");
    setWhatsapp("");
    setEmail("");
    setPaymentReference("");
    setPaidStatus("");
    setCommitments([]);
    setQuestion("");
    setError("");
    setStep("route");
  }

  function handleRouteNext(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!intent) {
      setError("Please select an option to continue.");
      return;
    }
    setStep(
      intent === "Register for the first batch" ? "register" : "inquiry"
    );
  }

  function toggleCommitment(option: string) {
    setCommitments((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  }

  async function submitToAppsScript(payload: Record<string, unknown>) {
    if (!APPS_SCRIPT_URL) {
      throw new Error(
        "Google Apps Script URL is not configured yet. Set NEXT_PUBLIC_APPS_SCRIPT_URL in your environment variables."
      );
    }

    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Could not submit form. Please try again.");
    }

    try {
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (json && json.ok === false) {
        throw new Error(json.error || "Submission failed.");
      }
    } catch (err) {
      if (err instanceof Error && err.message !== "Unexpected end of JSON input") {
        // If response isn't JSON (rare Apps Script redirect quirk), HTTP 200 already succeeded
        if (!err.message.toLowerCase().includes("json")) {
          throw err;
        }
      }
    }
  }

  async function handleRegisterSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !rotaryClub.trim() || !whatsapp.trim() || !email.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!paidStatus) {
      setError("Please indicate whether you have paid the program fee of ₹6,000.");
      return;
    }

    if (commitments.length !== 4) {
      setError(
        "Please tick all four. If any of these doesn't work for you, we request you not to register for this batch."
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitToAppsScript({
        submissionType: "registration",
        fullName: fullName.trim(),
        rotaryClub: rotaryClub.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        paymentReference: paymentReference.trim(),
        paidStatus,
        commitments,
      });
      setStep("done");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleInquirySubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    setSubmitting(true);
    try {
      await submitToAppsScript({
        submissionType: "inquiry",
        fullName: fullName.trim(),
        rotaryClub: rotaryClub.trim(),
        whatsapp: whatsapp.trim(),
        question: question.trim(),
      });
      setStep("done");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="step">
      <h3>
        <span>Step 2:</span> Complete the registration form.
      </h3>

      <div className="form-card on-light">
        <h4 className="rs-form-title">
          Rotary Story: First Batch Registration
        </h4>

        {step === "route" && (
          <form onSubmit={handleRouteNext} noValidate>
            <p className="rs-form-desc">
              A 4-week coaching program by Rotary Bangalore Social (Lead Club)
              - Rotary District 3191, that helps Rotarians share their ROTARY
              STORY and learn the art of storytelling along the way. Coaching
              delivered by YGB Club.
              <br />
              <br />
              Dates: Mon 14 Dec 2026 to Sun 10 Jan 2027, ending with Rotary
              Story Night on Wed 13 Jan 2027, 6 to 8 PM, at Koramangala Club.
              Seats: 10 only. Fee: Rs 6,000 per participant (regular fee Rs
              10,000). Funds will go to supporting a cause &mdash; paediatric
              heart surgery.
            </p>

            {error && (
              <div className="rs-error" role="alert">
                {error}
              </div>
            )}

            <div className="rs-field">
              <span className="rs-label">
                What would you like to do? <span className="rs-req">*</span>
              </span>
              <div className="rs-choice-list">
                {(
                  [
                    "Register for the first batch",
                    "I'd like to know more before registering",
                  ] as const
                ).map((option) => (
                  <label key={option} className="rs-choice">
                    <input
                      type="radio"
                      name="intent"
                      value={option}
                      checked={intent === option}
                      onChange={() => setIntent(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rs-form-actions">
              <button type="submit" className="btn btn-navy">
                Next
              </button>
              <button
                type="button"
                className="btn btn-clear"
                onClick={clearForm}
              >
                Clear form
              </button>
            </div>
          </form>
        )}

        {step === "register" && (
          <form onSubmit={handleRegisterSubmit} noValidate>
            <p className="rs-form-desc">
              Pay ₹6,000 using the QR code or bank details in Step 1 and enter
              your transaction reference ID below. Your seat is confirmed once
              both your payment and this form are received.
            </p>

            {error && (
              <div className="rs-error" role="alert">
                {error}
              </div>
            )}

            <div className="rs-field">
              <label className="rs-label" htmlFor="reg-name">
                Full name <span className="rs-req">*</span>
              </label>
              <input
                id="reg-name"
                type="text"
                required
                placeholder="Your answer"
                className="rs-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="reg-club">
                Rotary club <span className="rs-req">*</span>
              </label>
              <input
                id="reg-club"
                type="text"
                required
                placeholder="Your answer"
                className="rs-input"
                value={rotaryClub}
                onChange={(e) => setRotaryClub(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="reg-whatsapp">
                Mobile number (WhatsApp) <span className="rs-req">*</span>
              </label>
              <input
                id="reg-whatsapp"
                type="tel"
                required
                placeholder="Your answer"
                className="rs-input"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="reg-email">
                Email <span className="rs-req">*</span>
              </label>
              <input
                id="reg-email"
                type="email"
                required
                placeholder="Your answer"
                className="rs-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="reg-utr">
                UPI / Bank transaction reference ID (UTR). Leave blank if you
                have not paid yet.
              </label>
              <input
                id="reg-utr"
                type="text"
                placeholder="Your answer"
                className="rs-input"
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <span className="rs-label">
                Have you paid the program fee of Rs 6,000?{" "}
                <span className="rs-req">*</span>
              </span>
              <div className="rs-choice-list">
                {(
                  [
                    "Yes, I have paid",
                    "Not yet, I will pay shortly using the QR or bank details above",
                  ] as const
                ).map((option) => (
                  <label key={option} className="rs-choice">
                    <input
                      type="radio"
                      name="paidStatus"
                      value={option}
                      checked={paidStatus === option}
                      onChange={() => setPaidStatus(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rs-field">
              <span className="rs-label">
                Please confirm your commitment (tick all four){" "}
                <span className="rs-req">*</span>
              </span>
              <div className="rs-choice-list">
                {COMMITMENT_OPTIONS.map((option) => (
                  <label key={option} className="rs-choice">
                    <input
                      type="checkbox"
                      checked={commitments.includes(option)}
                      onChange={() => toggleCommitment(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rs-form-actions">
              <button
                type="button"
                className="btn btn-copy"
                onClick={() => {
                  setError("");
                  setStep("route");
                }}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn btn-navy"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
              <button
                type="button"
                className="btn btn-clear"
                onClick={clearForm}
              >
                Clear form
              </button>
            </div>
          </form>
        )}

        {step === "inquiry" && (
          <form onSubmit={handleInquirySubmit} noValidate>
            <p className="rs-form-desc">
              Leave your details and question, and we will get in touch. You can
              also email us at ygbclub2013@gmail.com.
            </p>

            {error && (
              <div className="rs-error" role="alert">
                {error}
              </div>
            )}

            <div className="rs-field">
              <label className="rs-label" htmlFor="inq-name">
                Full name
              </label>
              <input
                id="inq-name"
                type="text"
                placeholder="Your answer"
                className="rs-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="inq-club">
                Rotary club
              </label>
              <input
                id="inq-club"
                type="text"
                placeholder="Your answer"
                className="rs-input"
                value={rotaryClub}
                onChange={(e) => setRotaryClub(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="inq-whatsapp">
                Mobile number (WhatsApp)
              </label>
              <input
                id="inq-whatsapp"
                type="tel"
                placeholder="Your answer"
                className="rs-input"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </div>

            <div className="rs-field">
              <label className="rs-label" htmlFor="inq-question">
                What would you like to know?
              </label>
              <textarea
                id="inq-question"
                rows={4}
                placeholder="Your answer"
                className="rs-textarea"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>

            <div className="rs-form-actions">
              <button
                type="button"
                className="btn btn-copy"
                onClick={() => {
                  setError("");
                  setStep("route");
                }}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn btn-navy"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
              <button
                type="button"
                className="btn btn-clear"
                onClick={clearForm}
              >
                Clear form
              </button>
            </div>
          </form>
        )}

        {step === "done" && (
          <div className="rs-success" role="status">
            <p>
              Thank you! If you registered, we will confirm your seat on
              WhatsApp once we have received both your payment and this form. If
              you haven&apos;t paid yet, please pay Rs 6,000 using the QR code
              or bank details in Step 1. If you asked to know more, we will get
              in touch soon. - Rotary Bangalore Social and YGB Club
            </p>
            <div className="rs-form-actions">
              <button
                type="button"
                className="btn btn-navy"
                onClick={clearForm}
              >
                Submit another response
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
