"use client";

import { useState, type FormEvent } from "react";

export function B2BContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus("");
    setSuccess(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"), email: data.get("email"), phone: data.get("phone"),
          message: ["B2B / Bulk order enquiry", `Company: ${data.get("company")}`,
            `Country: ${data.get("country")}`, `Estimated quantity: ${data.get("quantity") || "To discuss"}`,
            `Catalogs requested: ${data.getAll("catalogs").join(", ") || "None selected"}`,
            "", String(data.get("message"))].join("\n"),
        }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Unable to send your enquiry. Please email us directly.");
      setSuccess(true);
      setStatus("Thank you. Your business enquiry has been sent to our team.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send. Please email us directly.");
    } finally { setSending(false); }
  }

  return <form className="b2b-form" onSubmit={submit}>
    <div className="b2b-fields">
      <label>Contact name *<input autoComplete="name" name="name" required /></label>
      <label>Company name *<input autoComplete="organization" name="company" required /></label>
      <label>Business email *<input autoComplete="email" name="email" type="email" required /></label>
      <label>Phone / WhatsApp<input autoComplete="tel" name="phone" type="tel" /></label>
      <label>Country *<input autoComplete="country-name" name="country" required /></label>
      <label>Estimated order quantity<input name="quantity" placeholder="e.g. 200 pieces" /></label>
    </div>
    <fieldset><legend>Send me your catalogs</legend><div className="b2b-checks">
      {["Horse", "Rider", "Pet"].map(category => <label key={category}><input type="checkbox" name="catalogs" value={category} />{category} products</label>)}
    </div></fieldset>
    <label>Tell us what you need *<textarea name="message" required rows={4} placeholder="Products, quantities, specifications, and preferred delivery timeline…" /></label>
    <button type="submit" disabled={sending}>{sending ? "Sending enquiry…" : "Send business enquiry →"}</button>
    <p className="b2b-form-note">* Required fields. Our team will reply to the email address you provide.</p>
    {status ? <p role={success ? "status" : "alert"} className={success ? "b2b-success" : "b2b-error"}>{status}</p> : null}
  </form>;
}
