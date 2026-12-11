import { Minus, Plus } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const { faq } = siteConfig;
  return (
    <section id="faq" className="faq section-space" aria-labelledby="faq-title">
      <div className="shell faq-layout">
        <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        <div className="faq-list">
          {faq.items.map(item => (
            <details key={item.question} name="visit-faq">
              <summary>
                <span>{item.question}</span>
                <Plus className="faq-plus" size={18} aria-hidden /><Minus className="faq-minus" size={18} aria-hidden />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
