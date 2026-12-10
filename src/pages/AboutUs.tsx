import { motion } from "framer-motion";
import { ArrowRight, LifeBuoy, Monitor, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

const waysWeHelp = [
  {
    icon: Monitor,
    title: "Build your digital presence",
    description:
      "Websites and digital tools shaped around your business, your goals, and the people you serve.",
  },
  {
    icon: Workflow,
    title: "Make work flow better",
    description:
      "Practical automation and systems that help simplify everyday operations.",
  },
  {
    icon: LifeBuoy,
    title: "Get support with tech",
    description:
      "Approachable software support for individuals and teams, from troubleshooting to setup.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" } as const,
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

export default function AboutUs() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__inner">
          <div className="about-hero__copy">
            <motion.span {...fadeUp()} className="about-hero__eyebrow">
              About DotClass
            </motion.span>
            <motion.h1 {...fadeUp(0.06)} id="about-title" className="about-hero__title">
              Tech that works{" "}
              <span>for everyone.</span>
            </motion.h1>
            <motion.p {...fadeUp(0.12)} className="about-hero__description">
              We help businesses and individuals get more from technology: building
              websites, streamlining operations, and providing practical software
              support.
            </motion.p>
            <motion.p {...fadeUp(0.18)} className="about-hero__approach">
              Whether you're tech-savvy or just getting started, we'll meet you
              where you are.
            </motion.p>
            <motion.div {...fadeUp(0.24)} className="about-hero__actions">
              <Link to="/contact" className="about-hero__contact">
                Talk to our team <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <div className="about-hero__visual">
            <figure className="about-hero__main-image">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=85"
                alt="A laptop set up for digital work"
                fetchPriority="high"
              />
            </figure>
            <figure className="about-hero__support-image">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80"
                alt="People collaborating around a laptop"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section
        id="about-services"
        className="about-services scroll-cue-target"
        aria-labelledby="about-services-title"
      >
        <div className="about-services__heading">
          <span className="about-section-kicker">How we help</span>
          <h2 id="about-services-title">
            From a big idea to everyday tech support.
          </h2>
        </div>
        <div className="about-services__grid">
          {waysWeHelp.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              {...fadeUp(index * 0.08)}
              className="about-service-card"
              key={title}
            >
              <span className="about-service-card__icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-title">
        <div>
          <span className="about-section-kicker">Let's make tech work for you</span>
          <h2 id="about-cta-title">Have a project or a tech question?</h2>
        </div>
        <Link to="/contact" className="about-cta__link">
          Get in touch <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
