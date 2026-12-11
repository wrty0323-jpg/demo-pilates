import { siteConfig } from "@/config/siteConfig";
import { MenuFilter } from "./MenuFilter";

export function MenuOrServices() {
  return (
    <section id="menu" className="menu-section section-space" aria-labelledby="menu-title">
      <MenuFilter menu={siteConfig.menu} locale={siteConfig.locale} />
    </section>
  );
}
