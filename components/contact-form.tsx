"use client";

import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import type { FormEvent } from "react";
import { buildWhatsAppLink } from "../lib/contact";
import { services } from "../lib/services";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      session: String(data.get("session") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    window.location.assign(buildWhatsAppLink(fields));
  }

  return (
    <form className="contact-form" method="post" onSubmit={handleSubmit} aria-labelledby="form-title">
      <h3 id="form-title">Send an enquiry</h3>
      <p className="form-intro">Tell me how I can help. Fields marked * are required.</p>
      <div className="form-row">
        <div className="field">
          <label htmlFor="contact-name">Your name *</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Full name"
            maxLength={100}
            pattern={String.raw`.*\S.*`}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="contact-phone">Phone number *</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            maxLength={35}
            pattern={String.raw`(?=(?:\D*\d){7,15}\D*$)[+\d\s\(\).\-]+`}
            title="Enter a phone number with 7 to 15 digits, including your country code if needed."
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-session">I’m interested in *</label>
        <div className="select-wrap">
          <select id="contact-session" name="session" defaultValue="" required>
            <option value="" disabled>Choose an option</option>
            {services.map(({ name }) => <option key={name}>{name}</option>)}
            <option>Not sure yet</option>
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-message">Your message <span>(optional)</span></label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          maxLength={600}
          placeholder="Anything you’d like me to know before we talk?"
        />
      </div>
      <button className="button button-primary form-submit" type="submit">
        <MessageCircle size={18} aria-hidden="true" />
        Continue to WhatsApp
        <ArrowRight className="form-submit-arrow" size={17} aria-hidden="true" />
      </button>
      <p className="form-note">You can review and send your message in WhatsApp.</p>
    </form>
  );
}
