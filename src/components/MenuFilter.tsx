"use client";

import Image from "next/image";
import { useState } from "react";
import type { MenuSection } from "@/config/siteConfig";
import { SectionHeading } from "./SectionHeading";

type Props = { menu: MenuSection; locale: string };

export function MenuFilter({ menu, locale }: Props) {
  const [category, setCategory] = useState<string | null>(null);
  const categories = [...new Set(menu.items.map(item => item.category))];
  const items = category === null ? menu.items : menu.items.filter(item => item.category === category);
  const price = new Intl.NumberFormat(locale);
  return (
    <div className="shell">
      <div className="menu-heading">
        <SectionHeading id="menu-title" eyebrow={menu.eyebrow} title={menu.title} />
        {categories.length > 1 && <div className="filters" role="group" aria-label={menu.filterLabel}>
          {[null, ...categories].map(value => (
            <button type="button" key={value === null ? "all" : `category-${value}`} aria-pressed={category === value}
              aria-controls="menu-items" onClick={() => setCategory(value)}>
              {value ?? menu.all}
            </button>
          ))}
        </div>}
      </div>
      {menu.items.length === 0 && <p>{menu.emptyMessage}</p>}
      <ul className="menu-grid grid" id="menu-items" aria-live="polite">
        {items.map(item => (
          <li className="menu-card" key={item.id}>
            <div className="menu-photo">
              <Image src={item.image} alt={item.alt} width={764} height={508}
                sizes="(max-width: 38rem) 92vw, (max-width: 57rem) 45vw, (max-width: 82rem) 30vw, 392px" />
            </div>
            <div className="menu-card-info">
              <p className="menu-kicker" lang="en">{item.label}</p>
              <div className="menu-name-price"><h3>{item.name}</h3><p>{typeof item.price === "number" ? <>{price.format(item.price)}<span>{menu.currencySuffix}</span></> : item.price}</p></div>
              <p className="menu-description">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
