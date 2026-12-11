import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1 className="section-title">{siteConfig.notFound.title}</h1>
      <Link className="button button-dark" href="/">{siteConfig.notFound.home}</Link>
    </main>
  );
}
