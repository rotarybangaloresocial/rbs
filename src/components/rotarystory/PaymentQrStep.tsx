"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

const BANK_DETAILS = {
  accountName: "Rotary Bangalore Social Trust",
  accountNumber: "300025112021",
  ifsc: "RATN0000427",
  branch: "Basaveshwara Nagar Branch",
  bank: "RBL Bank Limited",
  amount: "6000",
};

const UPI_PAY_URI = `upi://pay?pa=${BANK_DETAILS.accountNumber}@${BANK_DETAILS.ifsc}.ifsc.npci&pn=${encodeURIComponent(
  BANK_DETAILS.accountName
)}&am=${BANK_DETAILS.amount}&cu=INR&tn=${encodeURIComponent(
  "Rotary Story Program Fee"
)}`;

export function PaymentQrStep() {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copiedField, setCopiedField] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(UPI_PAY_URI, {
      width: 368,
      margin: 2,
      color: {
        dark: "#0B2340",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Ignore QR generation error
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleCopy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="step">
      <h3>
        <span>Step 1:</span> Pay the program fee.
      </h3>

      <div className="pay-box on-light">
        <div className="qr-wrap">
          {qrDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={qrDataUrl}
              alt="UPI Payment QR Code for Rotary Bangalore Social Trust — ₹6,000"
              width={184}
              height={184}
            />
          ) : (
            <div
              style={{
                width: 184,
                height: 184,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.85rem",
                color: "#4A5A70",
              }}
            >
              Generating QR...
            </div>
          )}
          <span className="qr-caption">Scan with any UPI app &middot; ₹6,000</span>
        </div>

        <div>
          <dl className="bank-list">
            <div className="bank-row">
              <dt>Account Name</dt>
              <dd>{BANK_DETAILS.accountName}</dd>
            </div>
            <div className="bank-row">
              <dt>Account No</dt>
              <dd>{BANK_DETAILS.accountNumber}</dd>
            </div>
            <div className="bank-row">
              <dt>IFSC</dt>
              <dd>{BANK_DETAILS.ifsc}</dd>
            </div>
            <div className="bank-row">
              <dt>Branch</dt>
              <dd>{BANK_DETAILS.branch}</dd>
            </div>
            <div className="bank-row">
              <dt>Bank</dt>
              <dd>{BANK_DETAILS.bank}</dd>
            </div>
            <div className="bank-row">
              <dt>Amount</dt>
              <dd>₹6,000</dd>
            </div>
          </dl>

          <div className="pay-actions">
            <a className="btn btn-gold" href={UPI_PAY_URI}>
              Pay ₹6,000 via UPI App
            </a>
            <button
              type="button"
              className="btn btn-copy"
              onClick={() =>
                handleCopy("acc", BANK_DETAILS.accountNumber)
              }
            >
              {copiedField === "acc" ? "Account No Copied" : "Copy Account No"}
            </button>
            <button
              type="button"
              className="btn btn-copy"
              onClick={() => handleCopy("ifsc", BANK_DETAILS.ifsc)}
            >
              {copiedField === "ifsc" ? "IFSC Copied" : "Copy IFSC"}
            </button>
          </div>
        </div>
      </div>

      <p className="small">
        Funds will go to supporting a cause &mdash; paediatric heart surgery.
        Keep your UPI / bank transaction reference (UTR); you&apos;ll need it in
        step 2.
      </p>
    </div>
  );
}
