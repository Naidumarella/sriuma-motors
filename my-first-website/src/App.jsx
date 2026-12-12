import { useEffect, useState } from 'react'
import { shopDetails } from './data/shopDetails.js'
import Navbar from './components/Navbar.jsx'
import motorTechnician from './assets/motor-technician.jpg'
import motorWorkshop from './assets/motor-workshop.jpg'
import motorWindings from './assets/motor-windings.jpg'
import motorCoilDetail from './assets/motor-coil-detail.jpg'
import waterPump from './assets/water-pump.jpg'
import './App.css'

const navigation = [
  { label: 'Home', href: '#home' }, { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' }, { label: 'Gallery', href: '#gallery' }, { label: 'Contact', href: '#contact' },
]
const services = [
  { title: 'Motor rewinding', description: 'Motor rewinding and related repair services.', image: motorWindings, alt: 'Copper windings inside an electric motor' },
  { title: 'Water pump repairs', description: 'Inspection, troubleshooting and repair of water pumps.', image: waterPump, alt: 'Portable water pump in a red protective frame' },
  { title: 'Electrical motor servicing', description: 'Motor inspection, maintenance and servicing.', image: motorTechnician, alt: 'Technician working on an electric motor with hand tools' },
  { title: 'Motor repair', description: 'General motor repair and troubleshooting.', image: motorCoilDetail, alt: 'Close view of copper coils in an electric motor' },
]
const galleryItems = [
  { title: 'Motor rewinding', image: motorWindings, alt: 'Copper windings inside an electric motor' },
  { title: 'Water pump repair', image: waterPump, alt: 'Portable water pump in a red protective frame' },
  { title: 'Electrical motor servicing', image: motorTechnician, alt: 'Technician servicing an electric motor' },
  { title: 'Motor inspection', image: motorCoilDetail, alt: 'Electric motor coil inspected during repair' },
  { title: 'Workshop equipment', image: motorWorkshop, alt: 'Technician inspecting industrial motor and pump equipment' },
]
const reasons = [
  ['check', 'Quality-focused repair work', 'Careful attention to repair work and workmanship.'],
  ['settings', 'Reliable motor servicing', 'Practical support for motor servicing needs.'],
  ['chat', 'Customer-friendly support', 'Clear, helpful communication when you need it.'],
  ['tools', 'Multiple repair services', 'Motor rewinding, pump repairs and servicing in one place.'],
  ['shield', 'Professional approach', 'A considered approach to every repair enquiry.'],
]
const currentYear = new Date().getFullYear()
const brandInitials = shopDetails.shopName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)
const shopCoordinates = '16.744179,82.157777'

function Icon({ name, size = 20 }) {
  const shapes = {
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <><path d="m5 12 4 4L19 6" /><circle cx="12" cy="12" r="9" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4L7.7 15a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8H14l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 1.8Z" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
    tools: <><path d="m14.7 6.3 3 3M5 19l8.4-8.4m-1.8-4.3a5 5 0 0 0 6.1 6.1l4.3 4.3a2 2 0 0 1-2.8 2.8l-4.3-4.3a5 5 0 0 0-6.1-6.1L4.5 5.3a2 2 0 0 1 2.8-2.8Z" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" /><path d="M8 8.5c.5 2.4 2.1 4 4.5 4.5" /></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>
}
function phoneHref() { return shopDetails.mobile ? `tel:${shopDetails.mobile.replace(/[^\d+]/g, '')}` : undefined }
function whatsappHref() {
  const configuredNumber = shopDetails.mobile.replace(/\D/g, '')
  const number = configuredNumber.startsWith('91') && configuredNumber.length === 12
    ? configuredNumber
    : configuredNumber.length === 10
      ? `91${configuredNumber}`
      : configuredNumber
  const message = 'Hello Sriuma Motors, I need information about motor rewinding and water pump repair services.'
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : undefined
}
function mapsHref() { return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopCoordinates)}` }
function directionsHref() { return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(shopCoordinates)}` }
function mapEmbedHref() { return `https://maps.google.com/maps?q=${shopCoordinates}&z=17&output=embed` }
function ActionLink({ href, children, className = '', ...props }) {
  if (!href) return <span className={`${className} action-disabled`} aria-disabled="true" {...props}>{children}</span>
  const external = href.startsWith('http')
  return <a className={className} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>{children}</a>
}
function SectionHeading({ eyebrow, title, description, light = false }) {
  return <div className={`section-heading${light ? ' section-heading-light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) }), { rootMargin: '-30% 0px -60% 0px' })
    navigation.forEach(({ href }) => { const section = document.querySelector(href); if (section) observer.observe(section) })
    return () => observer.disconnect()
  }, [])

  return <>
    <Navbar navigation={navigation} activeSection={activeSection} phoneHref={phoneHref()} shopName={shopDetails.shopName} />
    <main>
      <section className="hero" id="home"><div className="hero-grid">
        <div className="hero-copy"><span className="hero-kicker"><span /> MOTOR REPAIR · REWINDING · SERVICING</span>
          <div className="hero-brand">{shopDetails.shopName}</div>
          <h1>Motor rewinding, water pump repair <em>&amp; servicing</em></h1>
          <p>Your trusted destination for motor rewinding, water pump repairs and electrical motor servicing.</p>
          <div className="hero-actions"><a className="button button-red" href="#contact">Contact us <Icon name="arrow" /></a><a className="button button-outline" href="#services">View services <Icon name="arrow" /></a></div>
          <div className="hero-note"><span className="note-line" /> Practical care for the motors that keep you moving.</div>
        </div>
        <div className="hero-art-wrap"><div className="hero-art-label"><span className="label-mark">{brandInitials}</span><span>REPAIR<br />WITH CARE</span></div><img className="hero-photo" src={motorTechnician} alt="Technician working on an electric motor with hand tools" fetchPriority="high" /><div className="hero-art-caption"><span>01</span><span>MOTOR REPAIR<br />&amp; SERVICING</span></div><div className="art-cross cross-one" /><div className="art-cross cross-two" /></div>
      </div><div className="hero-bottom"><span>LOCAL SERVICE. SOLID WORK.</span><span>SCROLL TO EXPLORE <span className="scroll-mark">↓</span></span></div></section>

      <section className="about section-pad" id="about"><div className="about-art"><div className="about-art-backdrop" /><img className="about-photo" src={motorWorkshop} alt="Technician inspecting industrial motor and pump equipment" loading="lazy" decoding="async" /><span className="art-stamp">{shopDetails.shopName}</span></div>
        <div className="about-copy"><SectionHeading eyebrow="Who we are" title={`About ${shopDetails.shopName}`} /><p className="about-lead">{shopDetails.shopName} provides motor repair, rewinding and water pump repair services. We focus on quality workmanship, reliable service and customer satisfaction.</p><p>From troubleshooting to servicing, we offer practical support for your motor repair needs with a professional, customer-friendly approach.</p>
          <div className="about-details"><div><span>BUSINESS</span><strong>{shopDetails.shopName}</strong></div><div><span>OWNER</span><strong>{shopDetails.ownerName || 'Owner details to be added'}</strong></div></div><a className="text-link" href="#contact">Talk to our team <Icon name="arrow" /></a>
        </div>
      </section>

      <section className="services-section section-pad" id="services"><div className="section-topline"><SectionHeading eyebrow="What we do" title="Our services" description="Motor care, repair and maintenance to help keep your equipment working." /><span className="section-index">01 — 04</span></div>
        <div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><div className="service-card-top"><span>0{index + 1}</span><span className="service-arrow"><Icon name="arrow" size={18} /></span></div><img className="service-photo" src={service.image} alt={service.alt} loading="lazy" decoding="async" /><div className="service-card-copy"><h3>{service.title}</h3><p>{service.description}</p><ActionLink className="service-link" href={whatsappHref()}>Contact for service <Icon name="arrow" size={17} /></ActionLink></div></article>)}</div>
      </section>

      <section className="why-section section-pad"><div className="why-intro"><SectionHeading eyebrow="The SRIUMA approach" title={`Why choose ${shopDetails.shopName}?`} light /><p>Thoughtful repair support, useful services and a focus on doing the work well.</p><a className="button button-light" href="#contact">Get in touch <Icon name="arrow" /></a></div>
        <div className="why-list">{reasons.map(([icon, title, text], index) => <article className="why-item" key={title}><span className="why-icon"><Icon name={icon} /></span><span className="why-number">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="gallery-section section-pad" id="gallery"><div className="section-topline"><SectionHeading eyebrow="At the workshop" title="Our repair services" description="Explore the equipment and services associated with motor repair and servicing." /><span className="section-index">WORKSHOP PHOTOGRAPHY</span></div>
        <div className="gallery-grid">{galleryItems.map((item, index) => <figure className={`gallery-item gallery-item-${index + 1}`} key={item.title}><div className="gallery-art"><img src={item.image} alt={item.alt} loading="lazy" decoding="async" /></div><figcaption><span>0{index + 1}</span><strong>{item.title}</strong><span className="gallery-plus">+</span></figcaption></figure>)}</div>
      </section>

      <section className="contact-section section-pad" id="contact"><div className="contact-heading"><SectionHeading eyebrow="We're here to help" title={`Contact ${shopDetails.shopName}`} description="Have a motor or pump that needs attention? Reach out to discuss your service needs." /><ActionLink href={phoneHref()} className="button button-red"><Icon name="phone" /> Call now</ActionLink></div>
        <div className="contact-layout"><div className="contact-details">
          <article className="contact-card"><span className="contact-icon"><Icon name="phone" /></span><div><span>CALL US</span><ActionLink href={phoneHref()}>{shopDetails.mobile || 'Mobile number to be added'}</ActionLink></div></article>
          <article className="contact-card"><span className="contact-icon"><Icon name="pin" /></span><div><span>VISIT OUR SHOP</span><strong>{shopDetails.address || 'Shop address to be added'}</strong><ActionLink className="contact-sub-link" href={mapsHref()}>Open in Google Maps <Icon name="arrow" size={15} /></ActionLink></div></article>
          <article className="contact-card"><span className="contact-icon"><Icon name="clock" /></span><div><span>WORKING HOURS</span><strong>{shopDetails.workingHours || 'Hours to be added'}</strong></div></article>
          <article className="contact-card"><span className="contact-icon"><Icon name="settings" /></span><div><span>OWNER</span><strong>{shopDetails.ownerName || 'Owner name to be added'}</strong></div></article>
        </div>
        <div className="contact-visual"><div className="contact-visual-top"><span>HERE FOR YOUR MOTOR CARE</span><span>{brandInitials} / 01</span></div><img className="contact-photo" src={waterPump} alt="Portable water pump in a red protective frame" loading="lazy" decoding="async" /><div className="contact-visual-bottom"><p>Motor repairs, rewinding<br />&amp; pump servicing.</p><ActionLink href={whatsappHref()} className="button button-red"><Icon name="whatsapp" /> Message us</ActionLink></div></div></div>
        <div className="contact-map">
          <div className="contact-map-heading">
            <div><span className="eyebrow">Find the workshop</span><h3>Visit {shopDetails.shopName}</h3><p>View the shop location or get directions.</p></div>
            <ActionLink href={directionsHref()} className="button button-red"><Icon name="pin" /> Get Directions</ActionLink>
          </div>
          <div className="contact-map-frame">
            <iframe title={`Google Maps location of ${shopDetails.shopName}`} src={mapEmbedHref()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><a href="#home" className="brand-lockup footer-lockup"><span className="brand-mark">{shopDetails.shopName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)}</span><span className="brand-name">{shopDetails.shopName.split(' ')[0]}<span>{shopDetails.shopName.split(' ').slice(1).join(' ')}</span></span></a><p>Motor repair, rewinding and water pump services with a focus on quality workmanship and customer care.</p></div>
      <div className="footer-column"><h2>Explore</h2>{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
      <div className="footer-column"><h2>Services</h2>{services.map((service) => <a key={service.title} href="#services">{service.title}</a>)}</div>
      <div className="footer-column footer-contact"><h2>Find us</h2><strong>{shopDetails.ownerName || 'Owner details to be added'}</strong><ActionLink href={phoneHref()}>{shopDetails.mobile || 'Mobile number to be added'}</ActionLink><span>{shopDetails.address || 'Shop address to be added'}</span><span>{shopDetails.workingHours || 'Hours to be added'}</span></div>
    </div><div className="footer-bottom"><span>© {currentYear} {shopDetails.shopName}. All rights reserved.</span><a href="#home">Back to top ↑</a></div></footer>
    <ActionLink href={whatsappHref()} className="whatsapp-float" aria-label={`Chat with ${shopDetails.shopName} on WhatsApp`}><Icon name="whatsapp" size={25} /><span>Chat with us</span></ActionLink>
  </>
}

export default App
