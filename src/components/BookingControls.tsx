import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { ContactAction } from "./ContactAction";

export function BookingControls() {
  const { contact } = siteConfig;
  return (
    <>
      <div className="mobile-booking">
        <ContactAction channel="kakao" className="mobile-booking-link">
          <MessageCircle size={19} aria-hidden />{contact.mobileBooking}
        </ContactAction>
      </div>
      <dialog id="contact-demo" className="contact-dialog" aria-labelledby="contact-demo-title" aria-describedby="contact-demo-message">
        <MessageCircle size={25} strokeWidth={1.6} aria-hidden />
        <h2 id="contact-demo-title">{contact.demo.title}</h2>
        <p id="contact-demo-message">{contact.demo.message}</p>
        <form method="dialog"><button className="button button-dark">{contact.demo.close}</button></form>
      </dialog>
    </>
  );
}
