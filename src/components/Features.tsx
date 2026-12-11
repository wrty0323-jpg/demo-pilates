import { siteConfig } from "@/config/siteConfig";
import { BrandIcon } from "./Brand";

export function Features() {
  const { features } = siteConfig;
  return (
    <section id="about" className="features" aria-labelledby="features-title">
      <h2 id="features-title" className="sr-only">{features.title}</h2>
      <ul className="shell feature-list">
        {features.items.map(item => (
          <li key={item.title} className="feature flex items-center">
            <span className="feature-icon"><BrandIcon name={item.icon} size={25} /></span>
            <div><h3>{item.title}</h3><p>{item.description}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
