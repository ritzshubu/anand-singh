import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  ClipboardList,
  House,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
  Video,
} from "lucide-react";
import { ContactForm } from "../components/contact-form";
import { ConversationArt } from "../components/conversation-art";
import { contact, whatsappChat } from "../lib/contact";
import { services } from "../lib/services";
import { practiceSchema, site } from "../lib/site";

const serviceIcons = [House, Video, ClipboardList, ListChecks, Users, AudioLines];

const areasOfSupport = [
  "Autism spectrum disorder",
  "Cerebral palsy",
  "Down syndrome",
  "Developmental delays",
  "Speech & language delays",
  "Communication difficulties",
  "Social communication challenges",
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${site.name} — back to top`}>
      <span className="brand-mark"><MessageCircle size={23} strokeWidth={1.7} aria-hidden="true" /></span>
      <span className="brand-text">
        <span>Anand Speech Therapy</span>
        <span>PATNA · ONLINE</span>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(practiceSchema).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-content">
          <Brand />
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a className="nav-contact" href="#contact">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> SPEECH THERAPY FOR CHILDREN</p>
            <h1 id="hero-title">Helping children <em>find their voice.</em></h1>
            <p className="hero-intro">
              I’m <strong>{site.practitioner}</strong>, a speech therapist offering home-based sessions in Patna and online support for children and their families.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Ask about a session <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="#services">
                Explore services <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ConversationArt />
        </section>

        <div className="container">
          <ul className="practice-strip" aria-label="Practice highlights">
            <li>
              <span className="strip-icon strip-years" aria-hidden="true">9</span>
              <div><strong>9 years of experience</strong><span>Speech &amp; language therapy</span></div>
            </li>
            <li>
              <span className="strip-icon"><MapPin size={21} strokeWidth={1.7} aria-hidden="true" /></span>
              <div><strong>Home visits in Patna</strong><span>Based in Kankarbagh, Bihar</span></div>
            </li>
            <li>
              <span className="strip-icon"><Video size={21} strokeWidth={1.7} aria-hidden="true" /></span>
              <div><strong>Online sessions</strong><span>Speech therapy from home</span></div>
            </li>
          </ul>
        </div>

        <section id="services" className="section services-section container" aria-labelledby="services-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-label"><span>01</span> SERVICES</p>
              <h2 id="services-title">How I can help</h2>
            </div>
            <p className="section-summary">
              Support for your child’s speech, language and everyday communication, with guidance for you along the way.
            </p>
          </div>
          <ul className="service-grid">
            {services.map(({ name, description }, index) => {
              const Icon = serviceIcons[index] ?? MessageCircle;
              return (
                <li className="service-card" key={name}>
                  <span className="service-icon"><Icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="about" className="section about-section" aria-labelledby="about-title">
          <div className="container about-grid">
            <div>
              <p className="eyebrow section-label"><span>02</span> ABOUT ME</p>
              <h2 id="about-title">Meet Anand <em>Vijay Singh.</em></h2>
              <p>I’m a speech therapist with nine years of experience working with children with a range of developmental and communication needs.</p>
              <p>I set goals with families, adapt sessions to each child and review progress regularly. My aim is to help children communicate with more confidence and independence in everyday life.</p>
              <a className="text-link about-link" href="#contact">
                Let’s talk about your child’s needs <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="support-card">
              <span className="service-icon"><Users size={24} strokeWidth={1.65} aria-hidden="true" /></span>
              <h3>Who I work with</h3>
              <p>I have experience supporting children with:</p>
              <ul>
                {areasOfSupport.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section container" aria-labelledby="contact-title">
          <div className="contact-content">
            <p className="eyebrow section-label"><span>03</span> CONTACT</p>
            <h2 id="contact-title">Let’s <em>talk.</em></h2>
            <p>Have a question about therapy or want to arrange a first session? Tell me what you’re looking for and we can discuss the next step.</p>
            <address className="contact-details">
              <div>
                <span className="service-icon"><MapPin size={19} aria-hidden="true" /></span>
                <div>
                  <strong>Location</strong>
                  <span>{contact.street}, {contact.locality}<br />{contact.region} {contact.postalCode}, India</span>
                </div>
              </div>
              <div>
                <span className="service-icon"><Phone size={18} aria-hidden="true" /></span>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a>
                  <a href={`tel:${contact.alternatePhone.replaceAll(" ", "")}`}>{contact.alternatePhone}</a>
                </div>
              </div>
              <div>
                <span className="service-icon"><Mail size={19} aria-hidden="true" /></span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>
            </address>
            <a className="text-link direct-chat" href={whatsappChat}>
              <MessageCircle size={18} aria-hidden="true" /> Open WhatsApp directly <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <noscript><p>JavaScript is required to send the form to WhatsApp. You can use the direct link above instead.</p></noscript>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <Brand />
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a className="text-link" href="#top">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}
