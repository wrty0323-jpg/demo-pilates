import { Coffee, MapPin } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Hero() {
  const { hero } = siteConfig;
  return (
    <section className="hero relative isolate" aria-labelledby="hero-title">
      <picture className="hero-picture">
        <source media="(max-width: 40rem)" srcSet={hero.mobileImage} />
        <img src={hero.image} alt={hero.imageAlt} width={1760} height={880} fetchPriority="high" />
      </picture>
      <div className="hero-shade" aria-hidden />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow" lang="en">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.title.map((line, index) => <span key={index}>{line}</span>)}</h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a className="button button-light" href={hero.primary.href}><Coffee size={17} aria-hidden />{hero.primary.label}</a>
            <a className="button button-glass" href={hero.secondary.href}><MapPin size={16} aria-hidden />{hero.secondary.label}</a>
          </div>
        </div>
        <p className="hero-location"><span aria-hidden />{hero.location}</p>
      </div>
    </section>
  );
}
