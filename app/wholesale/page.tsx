import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { B2BContactForm } from "@/components/forms/b2b-contact-form";
import { PRODUCT_CATALOG_URL } from "@/lib/product-catalog";
import styles from "../b2b.module.css";

export const metadata: Metadata = {
  title: "Wholesale & Bulk Orders",
  description: "Contact Equinemates for bulk horse, rider, and pet product orders. Request our product catalogs and discuss wholesale requirements.",
};

const collections = [
  { title: "Farrier tools", image: "/b2b/hoof-rasp-catalog.jpg", description: "Hoof rasps, nippers, and hoof-care tools for professional farriers." },
  { title: "Rider essentials", image: "/collection banner/rider-banner.webp", description: "Riding apparel, gloves, and accessories for your range." },
  { title: "Tack & equipment", image: "/account/login-tack-background.jpg", description: "Explore equestrian equipment for stables and retailers." },
];

const featuredProducts = [
  { name: "Rubber bit guards · 6 colors", image: "bit-guards", asin: "B0H6G455S7" },
  { name: "Titanium-coated junior cow horse bit", image: "titanium-bit", asin: "B0H6BXLXP7" },
  { name: "CNC D-ring snaffle bit with copper roller", image: "d-ring-bit", asin: "B0H6C1Q7KH" },
  { name: "Junior cow horse bit with copper roller", image: "copper-roller-bit", asin: "B0FW56YVHY" },
  { name: "Western junior cow horse snaffle with sweet iron mouth", image: "sweet-iron-bit", asin: "B0H6BNTWMQ" },
  { name: "Western snaffle with CNC monogram", image: "cnc-monogram-bit", asin: "B0GK2M76B4" },
];

const brandLinks = [
  { label: "Facebook", href: "https://www.facebook.com/equinemates" },
  { label: "Instagram", href: "https://www.instagram.com/equinemates" },
  { label: "Threads", href: "https://www.threads.net/@equinemates" },
  { label: "Bio Site", href: "https://bio.site/equinemates" },
];

export default function Home() {
  const email = "info@equinemates.com";
  return <div className={styles.page}>
    <div className={styles.notice}><span>For business orders, connect with Equinemates.</span></div>
    <header className={styles.header}>
      <Link href="/" aria-label="Equinemates home"><Image src="/logo-t.png" width={190} height={65} alt="Equinemates" priority className={styles.logo} /></Link>
      <nav aria-label="Main navigation"><a href="#products">Our products</a><a href="#catalogs">Catalogs</a><a href="#contact" className={styles.navContact}>Business orders ↗</a></nav>
    </header>
    <main>
      <section className={styles.hero}>
        <div className={styles.heroCopy}><p className={styles.eyebrow}>EQUINEMATES · WHOLESALE</p>
          <h1>Horse. Rider. Pet.<br /><em>Equinemates.</em></h1>
          <p>Explore our catalog and connect with us for business orders.</p>
          <a className={styles.primary} href="#contact">Connect with us <span>↗</span></a>
          <p className={styles.heroNote}>For retailers, distributors & stables</p>
        </div>
        <div className={styles.heroImage}><Image src="/collection banner/horse-banner.webp" alt="Horse wearing a leather bridle and bit" fill priority sizes="(max-width: 760px) 100vw, 50vw" /></div>
      </section>
      <section className={styles.section} aria-labelledby="operations-heading">
        <div className={styles.sectionHead}>
          <div><p className={styles.eyebrow}>CRAFT · WORKSPACE · STOCK</p><h2 id="operations-heading">From the workbench to the warehouse.</h2></div>
          <p>Ask about specifications, stock, and order requirements.</p>
        </div>
        <div className={styles.operations}>
          {[
            { title: "Production", image: "production", alt: "Leather being stitched on an industrial sewing machine", source: "crop-craftsman-sewing-leather-on-machine-4173280" },
            { title: "The workspace", image: "workspace", alt: "Craftsperson measuring leather at a workshop bench", source: "focused-craftsman-lining-leather-in-workshop-4173286" },
            { title: "Stock & dispatch", image: "warehouse", alt: "Warehouse workers handling a package beside stocked shelving", source: "workers-walking-along-aisle-in-warehouse-4487383" },
          ].map(item => (
            <figure key={item.image}>
              <div className={styles.operationsImage}><Image src={`/b2b/${item.image}.jpg`} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
              <figcaption><h3>{item.title}</h3><small>Illustrative photo</small></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="products" className={styles.section}>
        <div className={styles.sectionHead}><div><p className={styles.eyebrow}>EXPLORE OUR RANGE</p><h2>Explore our range.</h2></div><p>Ask us about options and wholesale pricing.</p></div>
        <div className={styles.collections}>{collections.map(item => <article key={item.title}><div className={styles.collectionImage}><Image src={item.image} alt={item.title} fill sizes="(max-width: 760px) 100vw, 33vw" /></div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
      </section>
      <section id="catalogs" className={styles.catalogs}>
        <div>
          <p className={styles.eyebrow}>OUR PRODUCT CATALOG</p>
          <h2>Equinemates Catalog</h2>
          <p>Browse the range. Send us your product choices and quantities for a quote.</p>
        </div>
        <a className={styles.catalogCard} href={PRODUCT_CATALOG_URL} target="_blank" rel="noopener noreferrer">
          <Image src="/b2b/catalog.webp" alt="" width={96} height={112} />
          <span><strong>Equinemates Catalog</strong><small>Browse catalog</small></span>
          <span aria-hidden="true">↗</span>
        </a>
      </section>
      <section className={styles.section} aria-labelledby="featured-products">
        <div className={styles.sectionHead}>
          <div><p className={styles.eyebrow}>ON AMAZON</p><h2 id="featured-products">Our products on Amazon.</h2></div>
          <p>Browse individual listings or <a href="#contact">ask about business orders</a>.</p>
        </div>
        <ul className={styles.featuredProducts}>
          {featuredProducts.map(({ name, image, asin }) => (
            <li key={asin}>
              <a href={`https://www.amazon.com/dp/${asin}`} target="_blank" rel="noopener noreferrer">
                <Image src={`/b2b/${image}.webp`} alt="" width={88} height={88} />
                <span><strong>{name}</strong><small>View on Amazon</small></span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="contact" className={`${styles.section} ${styles.contact}`}><div><p className={styles.eyebrow}>BUSINESS ORDERS</p><h2>Connect with us.</h2><p>Tell us which products you need and your quantities.</p><a className={styles.email} href={`mailto:${email}`}>{email} ↗</a><div className={styles.development}><span>BUSINESS ENQUIRIES</span><h3>Need to send specifications?</h3><p>Attach your files with the <Link href="/wholesale/quote">wholesale quote form</Link>.</p></div></div><B2BContactForm /></section>
    </main>
    <footer className={styles.footer}><strong>EQUINEMATES</strong><nav aria-label="Equinemates social links">{brandLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</nav><span>© {new Date().getFullYear()} Equinemates</span></footer>
  </div>;
}
