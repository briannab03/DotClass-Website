import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { ServiceIcon, type ServiceIconName } from '../components/ServiceIcons'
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


type SupportDelivery = 'both' | 'in-person' | 'remote'

const supportTask = (name: string, delivery: SupportDelivery = 'both') => ({ name, delivery })

const supportCategories = [
  {
    title: 'Computers & Windows',
    tasks: [
      supportTask('Computer and laptop troubleshooting'),
      supportTask('Windows troubleshooting'),
      supportTask('Operating system updates'),
      supportTask('Software installation'),
      supportTask('Software configuration'),
      supportTask('Application troubleshooting'),
      supportTask('Driver installation and updates'),
      supportTask('Startup and performance optimization'),
      supportTask('Computer storage management'),
      supportTask('Temporary file and unnecessary application cleanup'),
      supportTask('Browser troubleshooting and configuration'),
      supportTask('Windows user account setup'),
      supportTask('Windows profile troubleshooting'),
      supportTask('New computer and laptop setup', 'in-person'),
      supportTask('Computer software health checks'),
    ],
  },
  {
    title: 'Office & Productivity Software',
    tasks: [
      supportTask('Microsoft Office installation and configuration'),
      supportTask('Microsoft Word support'),
      supportTask('Microsoft Excel support'),
      supportTask('Microsoft PowerPoint support'),
      supportTask('Microsoft Outlook configuration'),
      supportTask('Microsoft 365 troubleshooting'),
      supportTask('Google Workspace assistance'),
      supportTask('PDF software installation and troubleshooting'),
      supportTask('Zoom installation and troubleshooting'),
      supportTask('Google Meet setup and troubleshooting'),
      supportTask('Educational software installation and configuration'),
    ],
  },
  {
    title: 'Email, Cloud & Files',
    tasks: [
      supportTask('Email account setup and configuration'),
      supportTask('Email synchronization troubleshooting'),
      supportTask('Cloud storage setup and configuration'),
      supportTask('Cloud backup configuration'),
      supportTask('File organization and management'),
      supportTask('Data transfer between compatible devices', 'in-person'),
      supportTask('Data backup assistance'),
    ],
  },
  {
    title: 'Smartphones & Tablets',
    tasks: [
      supportTask('Smartphone setup and configuration', 'in-person'),
      supportTask('Tablet setup and configuration', 'in-person'),
      supportTask('Mobile application installation'),
      supportTask('Mobile application troubleshooting'),
      supportTask('Smartphone software updates'),
      supportTask('Tablet software updates'),
      supportTask('Mobile storage management'),
      supportTask('Account synchronization assistance'),
      supportTask('Phone and tablet email configuration'),
      supportTask('Parental control setup'),
    ],
  },
  {
    title: 'Security & Privacy',
    tasks: [
      supportTask('Privacy and security configuration'),
      supportTask('Antivirus installation and configuration'),
      supportTask('Malware scanning and basic cleanup'),
      supportTask('Basic cybersecurity assistance'),
      supportTask('Multi-factor authentication setup'),
      supportTask('Password manager setup'),
      supportTask('Account security assistance'),
    ],
  },
  {
    title: 'Wi-Fi & Networking',
    tasks: [
      supportTask('Wi-Fi troubleshooting'),
      supportTask('Internet connectivity troubleshooting'),
      supportTask('Basic network diagnostics'),
      supportTask('DNS configuration assistance'),
      supportTask('Router configuration'),
      supportTask('Home Wi-Fi setup', 'in-person'),
    ],
  },
  {
    title: 'Printers & Accessories',
    tasks: [
      supportTask('Network printer configuration'),
      supportTask('Shared folder and network drive configuration'),
      supportTask('Printer installation and setup', 'in-person'),
      supportTask('Printer driver installation'),
      supportTask('Printer troubleshooting'),
      supportTask('Scanner installation and configuration', 'in-person'),
      supportTask('Webcam installation and configuration', 'in-person'),
      supportTask('Microphone and speaker configuration', 'in-person'),
      supportTask('External monitor setup', 'in-person'),
      supportTask('USB peripheral configuration', 'in-person'),
    ],
  },
  {
    title: 'Video Calls, Learning & Guidance',
    tasks: [
      supportTask('Video conferencing setup'),
      supportTask('Remote technical assistance', 'remote'),
      supportTask('General computer and smartphone assistance'),
      supportTask('Digital literacy and basic technology lessons'),
      supportTask('Educational platform assistance for parents and students'),
      supportTask('New device orientation and walkthroughs', 'in-person'),
      supportTask('Technology recommendations and purchasing guidance', 'remote'),
      supportTask('Basic device maintenance guidance', 'remote'),
      supportTask('Software compatibility assessment'),
    ],
  },
]

const supportDeliveryLabels: Record<SupportDelivery, string> = {
  both: 'Remote + in person',
  'in-person': 'In person',
  remote: 'Remote',
}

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

      <section id="digital-services" className="services-catalog">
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


      <section className="software-support" aria-labelledby="software-support-title">
        <div className="software-support__panel">
          <div className="software-support__intro">
            <div className="software-support__eyebrow">
              <span className="software-support__new-badge">New service</span>
              <span>Friendly help for everyday tech</span>
            </div>
            <h2 id="software-support-title" className="software-support__title">Software Technical Support</h2>
            <p className="software-support__lead">
              From Windows and Microsoft 365 to mobile apps, Wi-Fi, printers, and more, get help with the technology you use every day.
            </p>
            <p className="software-support__delivery-note">
              Remote support and in-person assistance are available depending on the service. Check each task for its delivery options.
            </p>
            <Link to="/contact" className="software-support__cta">
              Ask about technical support <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="software-support__catalog">
            <div className="software-support__catalog-heading">
              <h3>What we can help with</h3>
              <p>Choose a category to see the services and how they’re delivered.</p>
            </div>
            <div className="software-support__categories">
              {supportCategories.map((category) => (
                <details className="software-support__category" key={category.title}>
                  <summary>
                    <span>{category.title}</span>
                    <span className="software-support__category-count">{category.tasks.length} services</span>
                  </summary>
                  <ul className="software-support__task-list">
                    {category.tasks.map((task) => (
                      <li className="software-support__task" key={task.name}>
                        <span>{task.name}</span>
                        <span className={`software-support__delivery software-support__delivery--${task.delivery}`}>
                          {supportDeliveryLabels[task.delivery]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="services-cta">
        <h2 className="services-cta__title">Ready to start your project?</h2>
        <p className="services-cta__text">Let's discuss how our technology solutions can take your business to the next level.</p>
        <div className="services-cta__buttons">
          <Link to="/contact" className="btn btn-primary">Book a consultation</Link>
          <Link to="/contact" className="btn btn-outline btn-cta-outline">Get in touch</Link>
        </div>
      </section>
    </div>
  )
}
