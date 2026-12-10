import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "Our ecommerce store is under development and will be live soon.",
};

export default function ComingSoonPage() {
  return (
    <main className="storefront-coming-soon">
      <h1>Our ecommerce store is under development and will be live soon.</h1>
    </main>
  );
}
