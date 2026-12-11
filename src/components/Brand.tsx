import { Armchair, Bean, Coffee, Croissant, Leaf, Store } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const icons = { armchair: Armchair, bean: Bean, coffee: Coffee, croissant: Croissant, leaf: Leaf, store: Store };

export function BrandIcon({ name, size = 24 }: { name: keyof typeof icons; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden />;
}

export function Brand() {
  const { brand, navigation } = siteConfig;
  return (
    <a className="brand inline-flex items-center" href="#top" aria-label={navigation.home}>
      <span className="brand-symbol"><BrandIcon name={brand.icon} size={31} /></span>
      <span className="brand-wordmark">
        <span className="brand-name">{brand.name}</span>
        <span className="brand-latin" lang="en">{brand.latinName}</span>
      </span>
    </a>
  );
}
