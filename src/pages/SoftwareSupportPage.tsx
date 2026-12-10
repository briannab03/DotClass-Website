import { ArrowRight, Headset, Laptop } from "lucide-react";
import { Link } from "react-router-dom";
import {
  SoftwareSupportAvailability,
  SoftwareSupportCatalog,
} from "../components/SoftwareSupportContent";
import ScrollCue from "../components/ScrollCue";

export default function SoftwareSupportPage() {
  return (
    <main className="software-support-page">
      <section className="software-support-page__hero" aria-labelledby="software-support-page-title">
        <div className="software-support-page__hero-inner">
          <div className="software-support-page__hero-copy">
            <span className="software-support-page__eyebrow">Tech Support</span>
            <h1 id="software-support-page-title">Software Technical Support</h1>
            <p>
              Friendly, practical help with the software and technology you use
              every day, whether at home, at work, or while learning something new.
            </p>
            <Link to="/contact" className="software-support-page__hero-link">
              Contact us about support <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="software-support-page__visual" aria-hidden="true">
            <div className="software-support-page__visual-icon">
              <Headset size={38} strokeWidth={1.6} />
            </div>
            <p>Tech help that meets you where you are.</p>
            <div className="software-support-page__visual-tags">
              <span><Laptop size={15} /> Software support</span>
              <span>Remote + in person</span>
            </div>
          </div>
        </div>
        <ScrollCue targetId="support-availability" label="Scroll to learn more" />
      </section>

      <section
        id="support-availability"
        className="software-support-page__availability scroll-cue-target"
        aria-labelledby="software-support-hours-title"
      >
        <div className="software-support-page__section-inner">
          <div className="software-support-page__section-heading">
            <span className="software-support-page__eyebrow">Availability</span>
            <h2 id="software-support-hours-title">Support hours and locations</h2>
          </div>
          <SoftwareSupportAvailability />
        </div>
      </section>

      <section
        id="support-categories"
        className="software-support-page__catalog"
        aria-labelledby="software-support-catalog-title"
      >
        <div className="software-support-page__section-inner">
          <div className="software-support-page__section-heading">
            <span className="software-support-page__eyebrow">What we can help with</span>
            <h2 id="software-support-catalog-title">Browse software support</h2>
            <p>Expand a category to see the available tasks and how each is delivered.</p>
          </div>
          <SoftwareSupportCatalog />
        </div>
      </section>

      <section className="software-support-page__contact" aria-labelledby="software-support-contact-title">
        <div>
          <span className="software-support-page__eyebrow">Need a hand?</span>
          <h2 id="software-support-contact-title">Tell us what you need help with.</h2>
        </div>
        <Link to="/contact" className="software-support-page__hero-link">
          Get in touch <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
