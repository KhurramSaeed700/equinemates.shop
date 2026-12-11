import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCT_CATALOG_URL } from "@/lib/product-catalog";

import { CatalogRequestForm } from "@/components/forms/catalog-request-form";

export const metadata: Metadata = {
  title: "Catalog Request",
  description: "View the Equinemates digital catalog or request a printed copy.",
};

export default function CatalogRequestPage() {
  return (
    <div className="grid-two">
      <section className="panel">
        <h2>Catalog Access</h2>
        <p>
          Browse the latest digital catalog online or request printed copies for
          showroom and procurement teams.
        </p>
        <div className="action-row section-spacing">
          <a className="btn-primary" href={PRODUCT_CATALOG_URL} target="_blank" rel="noopener noreferrer">
            View Digital Catalog ↗
          </a>
          <Link className="btn-secondary" href="/wholesale/quote">
            Need bulk pricing?
          </Link>
        </div>
        <ul className="trust-list section-spacing">
          <li>Business/wholesale routing for procurement teams</li>
          <li>Company information capture for account onboarding</li>
          <li>Email delivery workflow connected with request IDs</li>
        </ul>
      </section>
      <section>
        <h2>Request Printed Catalog</h2>
        <CatalogRequestForm />
      </section>
    </div>
  );
}
