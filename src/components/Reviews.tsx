import { Quote } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { SectionHeading } from "./SectionHeading";

export function Reviews() {
  const { reviews } = siteConfig;
  return (
    <section id="reviews" className="reviews section-space" aria-labelledby="reviews-title">
      <div className="shell">
        <SectionHeading id="reviews-title" eyebrow={reviews.eyebrow} title={reviews.title} />
        <div className="review-grid grid">
          {reviews.items.map(item => (
            <figure key={item.author} className="review">
              <Quote size={23} strokeWidth={1.5} aria-hidden />
              <blockquote>{item.text}</blockquote>
              <figcaption><strong>{item.author}</strong><span>{item.occasion}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
