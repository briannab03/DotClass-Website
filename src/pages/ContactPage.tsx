import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import {
  CONTACT_EMAIL,
  WHATSAPP_HREF,
} from "../constants/contact";
import "./ContactPage.css";

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="contact-page__shell">
        <div className="contact-page__intro">
          <span className="contact-page__eyebrow">
            <span className="contact-page__eyebrow-dot" />
            Get in touch
          </span>
          <h1>Let's make your next tech step a good one.</h1>
          <p className="contact-page__lead">
            Have an idea to build, a system to improve, or a tech issue to solve?
            Reach out and tell us what you need.
          </p>

          <div className="contact-page__prompt">
            <div>
              <h2>Start with the details</h2>
              <p>
                A little context about your project or support question helps us
                understand how to help.
              </p>
            </div>
          </div>
        </div>

        <aside className="contact-page__panel" aria-labelledby="contact-panel-title">
          <span className="contact-page__panel-kicker">Direct contact</span>
          <h2 id="contact-panel-title">Choose your channel</h2>
          <p className="contact-page__panel-copy">
            Reach our team by email or start a conversation on WhatsApp.
          </p>

          <div className="contact-page__channels">
            <a className="contact-channel contact-channel--email" href={`mailto:${CONTACT_EMAIL}`}>
              <span className="contact-channel__icon">
                <Mail size={20} aria-hidden="true" />
              </span>
              <span className="contact-channel__text">
                <strong>Email our team</strong>
                <small>{CONTACT_EMAIL}</small>
              </span>
              <ArrowUpRight className="contact-channel__arrow" size={19} aria-hidden="true" />
            </a>

            <a
              className="contact-channel contact-channel--whatsapp"
              href={WHATSAPP_HREF}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="contact-channel__icon">
                <MessageCircle size={20} aria-hidden="true" />
              </span>
              <span className="contact-channel__text">
                <strong>WhatsApp</strong>
                <small>Start a chat</small>
              </span>
              <ArrowUpRight className="contact-channel__arrow" size={19} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-page__note">
            <span className="contact-page__note-dot" />
            <p>We respond to enquiries during business hours.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
