import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export function CategoryComingSoon({ path }: { path: string[] }) {
  return (
    <section className="category-coming-soon">
      <Breadcrumb items={[{ href: "/products", label: "Products" }, { label: path.at(-1) ?? "Category" }]} />
      <p className="category-coming-soon-name">{path.join(" / ")}</p>
      <h1>Products are coming soon</h1>
      <p>We’re preparing this collection. Please check back soon for new products.</p>
      <Link className="btn btn-primary" href="/products">Browse available products</Link>
    </section>
  );
}
