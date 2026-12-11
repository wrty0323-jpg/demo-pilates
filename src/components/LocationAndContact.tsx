import Image from "next/image";
import { Camera, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { ContactAction } from "./ContactAction";
import { SectionHeading } from "./SectionHeading";

export function LocationAndContact() {
  const { contact } = siteConfig;
  return (
    <section id="visit" className="visit section-space" aria-labelledby="visit-title">
      <div className="shell visit-layout">
        <div className="visit-photo"><Image src={contact.image} alt={contact.imageAlt} width={764} height={508}
          sizes="(max-width: 48rem) 92vw, (max-width: 82rem) 45vw, 570px" /></div>
        <div className="visit-info">
          <SectionHeading id="visit-title" eyebrow={contact.eyebrow} title={contact.title} />
          <dl className="contact-list">
            <div><dt><MapPin aria-hidden />{contact.addressLabel}</dt>
              <dd><p>{contact.address}</p><small>{contact.transit}</small>
                <a className="text-link" href={contact.mapUrl} target="_blank" rel="noopener noreferrer">{contact.mapLabel}</a></dd></div>
            <div><dt><Clock3 aria-hidden />{contact.hoursLabel}</dt>
              <dd><p>{contact.hours}</p><small>{contact.lastOrder}</small></dd></div>
            <div><dt><Phone aria-hidden />{contact.phoneLabel}</dt>
              <dd><ContactAction channel="phone" className="phone-link">{contact.phone}</ContactAction></dd></div>
          </dl>
          <div className="visit-actions flex flex-wrap">
            <ContactAction channel="kakao" className="button button-dark"><MessageCircle size={17} aria-hidden />{contact.booking}</ContactAction>
            <ContactAction channel="instagram" className="button button-outline"><Camera size={17} aria-hidden />{contact.instagramLabel}</ContactAction>
          </div>
        </div>
      </div>
    </section>
  );
}
