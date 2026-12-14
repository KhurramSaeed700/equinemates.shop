import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "Our ecommerce store is under development and will be live soon.",
};

const socialProfiles = [
  { name: "Facebook", url: process.env.EQUINEMATES_FACEBOOK_URL },
  { name: "Instagram", url: process.env.EQUINEMATES_INSTAGRAM_URL },
  { name: "YouTube", url: process.env.EQUINEMATES_YOUTUBE_URL },
].filter(({ url }) => url?.startsWith("https://"));

export default function ComingSoonPage() {
  return (
    <main className="storefront-coming-soon">
      <section className="storefront-coming-soon-content">
        <div className="storefront-coming-soon-logo">
          <Image className="coming-soon-logo-light" src="/logo-t.png" alt="Equinemates" width={749} height={156} preload />
          <Image className="coming-soon-logo-dark" src="/logo-white.png" alt="Equinemates" width={749} height={156} />
        </div>
        <h1>Coming soon</h1>
        <p>Our ecommerce store is under development and will be live soon.</p>
        <p>Wholesale &amp; business orders</p>
        <Link className="btn-primary" href="/wholesale">Explore wholesale <span aria-hidden="true">↗</span></Link>
        <div className="storefront-coming-soon-links">
          <a href="mailto:info@equinemates.com">info@equinemates.com</a>
          {socialProfiles.map(({ name, url }) => <a key={name} href={url}>{name}</a>)}
        </div>
      </section>
    </main>
  );
}
