import Link from "next/link";

import { AccessibilityMenu } from "@/components/accessibility/accessibility-menu";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/ui/icons";
import { NewsletterSignupForm } from "@/components/marketing/newsletter-signup-form";
import { getAdminAccess } from "@/lib/server/admin-auth";

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", Icon: FacebookIcon },
  { href: "https://instagram.com", label: "Instagram", Icon: InstagramIcon },
  { href: "https://wa.me/923001112222", label: "WhatsApp", Icon: WhatsAppIcon },
  { href: "https://youtube.com", label: "YouTube", Icon: YouTubeIcon },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: LinkedInIcon },
];

const policyLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Shipping Policy", href: "#" },
  { label: "Returns & Refunds", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

export async function SiteFooter() {
  const adminAccess = await getAdminAccess();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <section className="social-prominent footer-social-section">
          <h3>Follow Equinemates</h3>
          <div className="social-links prominent">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                aria-label={label}
                href={href}
                key={label}
                rel="noreferrer"
                target="_blank"
              >
                <Icon height={24} width={24} />
              </Link>
            ))}
          </div>
        </section>

        <section className="footer-link-section footer-customer-care">
          <h3>Customer Care</h3>
          <ul>
            <li>
              <Link href="/contact">Help</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/account/orders">Track Your Order</Link>
            </li>
            <li>
              <Link href="/catalog-request">Catalog Request</Link>
            </li>
            <li>
              <Link href="/wholesale/quote">Wholesale Inquiry</Link>
            </li>
            <li>
              <Link href="/wholesale">B2B &amp; Bulk Orders</Link>
            </li>
          </ul>
        </section>

        <section className="footer-link-section footer-about-section">
          <h3>About Equinemates</h3>
          <ul>
            <li>
              <Link href="/about">Our Story</Link>
            </li>
            <li>
              <Link href="/products">Shop Collections</Link>
            </li>
            {adminAccess.isAuthorized ? (
              <li>
                <Link href="/admin">Admin Panel</Link>
              </li>
            ) : null}
            {adminAccess.isSuperAdmin ? (
              <li>
                <Link href="/super-admin">Super Admin</Link>
              </li>
            ) : null}
            <li>
              <Link href="/wholesale/dashboard">Wholesale Dashboard</Link>
            </li>
          </ul>
        </section>

        <section className="footer-newsletter-section">
          <h3>Newsletter Signup</h3>
          <p>
            Sign up for product launches, promotions, and stable supply updates.
          </p>
          <NewsletterSignupForm />
          {/* social icons moved to prominent location */}
        </section>

        {/* Removed App Download / future mobile app section per request */}
      </div>

      <div className="footer-policy-strip">
        <div className="container">
          {policyLinks.map((item) => (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
          <AccessibilityMenu />
        </div>
      </div>

      <p className="footer-bottom">
        {new Date().getFullYear()} Equinemates. All rights reserved.
      </p>
    </footer>
  );
}
