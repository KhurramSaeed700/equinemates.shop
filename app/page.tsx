import type { Metadata } from "next";
import Image from "next/image";
import { B2BContactForm } from "@/components/forms/b2b-contact-form";
import { PRODUCT_CATALOG_URL } from "@/lib/product-catalog";
import styles from "./b2b.module.css";

export const metadata: Metadata = {
  title: "Wholesale & Bulk Orders",
  description: "Contact Equinemates for bulk horse, rider, and pet product orders. Request our product catalogs while our e-commerce site is under development.",
};

const collections = [
  { title: "Farrier tools", image: "/products/hoof-rasp.svg", description: "Hoof rasps, nippers, and hoof-care tools for professional farriers." },
  { title: "Rider essentials", image: "/collection banner/rider-banner.webp", description: "Riding apparel, gloves, and accessories for your range." },
  { title: "Tack & equipment", image: "/account/login-tack-background.jpg", description: "Explore equestrian equipment for stables and retailers." },
];

export default function Home() {
  const email = process.env.CONTACT_TO_EMAIL || "equinemates@gmail.com";
  return <div className={styles.page}>
    <div className={styles.notice}>Our e-commerce site is under development. <span>We’re open for B2B & bulk order enquiries.</span></div>
    <header className={styles.header}>
      <a href="#" aria-label="Equinemates home"><Image src="/logo-t.png" width={190} height={65} alt="Equinemates" priority className={styles.logo} /></a>
      <nav aria-label="Main navigation"><a href="#products">Our products</a><a href="#catalogs">Catalogs</a><a href="#contact" className={styles.navContact}>Let’s talk business ↗</a></nav>
    </header>
    <main>
      <section className={styles.hero}>
        <div className={styles.heroCopy}><p className={styles.eyebrow}>EQUINEMATES · BUSINESS ENQUIRIES</p>
          <h1>Your next<br />great partnership<br /><em>starts here.</em></h1>
          <p>Horse, rider, and pet essentials for your business. Connect with us for bulk orders, product catalogs, and wholesale enquiries.</p>
          <a className={styles.primary} href="#contact">Discuss a bulk order <span>↗</span></a>
          <p className={styles.heroNote}>For retailers, distributors, stables & business buyers</p>
        </div>
        <div className={styles.heroImage}><Image src="/collection banner/horse-banner.webp" alt="Leather bridle and bit on a horse" fill priority sizes="(max-width: 760px) 100vw, 50vw" /><div className={styles.imageCaption}>Made for the world of horses.<br /><span>Ready for your business.</span></div></div>
      </section>
      <section id="products" className={styles.section}>
        <div className={styles.sectionHead}><div><p className={styles.eyebrow}>EXPLORE OUR RANGE</p><h2>Products with purpose.</h2></div><p>A glimpse of our range. Contact us for product details, available options, and bulk pricing.</p></div>
        <div className={styles.collections}>{collections.map(item => <article key={item.title}><div className={styles.collectionImage}><Image src={item.image} alt={item.title} fill sizes="(max-width: 760px) 100vw, 33vw" /></div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section>
      <section id="catalogs" className={styles.catalogs}><div><p className={styles.eyebrow}>OUR PRODUCT CATALOGS</p><h2>Find the right fit<br />for your business.</h2><p>Browse our digital product catalog online, then contact our team to discuss product specifications, quantities, and bulk pricing.</p></div><div className={styles.catalogList}><a href={PRODUCT_CATALOG_URL} target="_blank" rel="noopener noreferrer"><span>01</span>View Equinemates catalog<span aria-hidden="true">↗</span></a><a href="#contact"><span>02</span>Request catalog assistance<span aria-hidden="true">↗</span></a><p>The digital catalog opens in a new tab. For product enquiries, use the form below.</p></div></section>
      <section id="contact" className={`${styles.section} ${styles.contact}`}><div><p className={styles.eyebrow}>LET’S WORK TOGETHER</p><h2>Tell us about<br />your bulk order.</h2><p>Share what you’re looking for. We’ll help you explore product options, catalogs, pricing, and order requirements.</p><a className={styles.email} href={`mailto:${email}`}>{email} ↗</a><div className={styles.development}><span>ONLINE STORE · COMING SOON</span><h3>Something good is on its way.</h3><p>Our e-commerce site is under development. In the meantime, contact our team directly for business enquiries and bulk orders.</p></div></div><B2BContactForm /></section>
    </main>
    <footer className={styles.footer}><strong>EQUINEMATES</strong><p>Horse. Rider. Pet. Your business partner.</p><span>© {new Date().getFullYear()} Equinemates</span></footer>
  </div>;
}
