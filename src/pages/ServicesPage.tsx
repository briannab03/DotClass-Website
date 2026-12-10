import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { ServiceIcon, type ServiceIconName } from '../components/ServiceIcons'
import { SoftwareSupportAvailability } from '../components/SoftwareSupportContent'
import './ServicesPage.css'

const services: {
  title: string
  description: string
  icon: ServiceIconName
}[] = [
  {
    title: 'Web Development',
    description: 'Crafting responsive, high-performance websites tailored to your brand. We focus on SEO-friendly architecture and seamless user experiences across all devices.',
    icon: 'monitor',
  },
  {
    title: 'App Development',
    description: 'Building intuitive iOS and Android applications. From concept to deployment, we deliver robust mobile solutions that engage users and drive growth.',
    icon: 'phone',
  },
  {
    title: 'Automation',
    description: 'Streamlining your workflows with intelligent automation tools. Reduce manual effort and minimize errors by automating repetitive business processes.',
    icon: 'lightning',
  },
  {
    title: 'Site Maintenance',
    description: 'Keeping your platform secure, updated, and bug-free. We provide continuous support and updates to ensure your digital presence never skips a beat.',
    icon: 'gear',
  },
  {
    title: 'Quality Assurance',
    description: 'Rigorous testing to ensure your software is flawless. Our QA experts identify potential issues before they reach your users, ensuring reliability.',
    icon: 'check',
  },
  {
    title: 'Load Testing',
    description: 'Preparing your infrastructure for peak traffic. We simulate high-load scenarios to verify system stability and prevent crashes during critical times.',
    icon: 'lightning',
  },
]

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="services-hero__inner">
          <div className="services-hero__copy">
            <span className="services-hero__eyebrow">
              <Sparkles size={15} aria-hidden="true" />
              Digital solutions + human support
            </span>
            <h1 className="services-hero__title">
              Good tech should <span>make life easier.</span>
            </h1>
            <p className="services-hero__intro">
              We offer digital solutions for businesses and practical software support for individuals and teams.
              From strategy and custom websites to everyday troubleshooting and ongoing maintenance, we're with you every step.
            </p>
            <div className="services-hero__actions">
              <a className="services-hero__primary" href="#digital-services">
                Explore our services <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <Link className="services-hero__secondary" to="/contact">
                Talk to our team <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="services-hero__visual" aria-hidden="true">
            <div className="services-hero__halo" />
            <div className="services-hero__visual-card">
              <div className="services-hero__visual-top">
                <span>DOTCLASS</span>
                <span className="services-hero__status">READY TO HELP</span>
              </div>
              <div className="services-hero__visual-icon">
                <ServiceIcon name="monitor" />
              </div>
              <p>Ideas into <em>impact.</em></p>
              <div className="services-hero__steps">
                <span>Discover</span>
                <span>Build</span>
                <span>Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="digital-services" className="services-catalog scroll-cue-target">
        <div className="services-catalog__heading">
          <div>
            <span className="services-section-kicker">What we do</span>
            <h2>Build it. Improve it. Keep it running.</h2>
          </div>
          <p>Practical digital work and technical expertise, shaped around what you need.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
              <article
                key={service.title}
                className="service-card"
              >
                <div className="service-card__icon-wrap">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
                <Link to="/contact" className="service-card__cta">
                  Discuss this service <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
          ))}
        </div>
      </section>


      <section className="software-support-feature" aria-labelledby="software-support-title">
        <div className="software-support-feature__intro">
          <div className="software-support-feature__eyebrow">
            <span className="software-support-feature__badge">New service</span>
            <span>Friendly help for everyday tech</span>
          </div>
          <h2 id="software-support-title">Software Technical Support</h2>
          <p>
            Practical software help for individuals and teams, from troubleshooting
            to setup. See everything we can help with and how support is delivered.
          </p>
          <div className="software-support-feature__actions">
            <Link to="/software-technical-support" className="software-support-feature__primary">
              Explore tech support <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="software-support-feature__contact">
              Contact us
            </Link>
          </div>
        </div>
        <div className="software-support-feature__details">
          <SoftwareSupportAvailability compact />
        </div>
      </section>

      <section className="services-cta">
        <h2 className="services-cta__title">Have a digital project in mind?</h2>
        <p className="services-cta__text">
          Let's talk about websites, apps, automation, maintenance, QA, or load testing.
        </p>
        <div className="services-cta__buttons">
          <Link to="/contact" className="btn btn-primary">Discuss your project</Link>
        </div>
      </section>
    </div>
  )
}
