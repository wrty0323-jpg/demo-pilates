import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Brand } from "./Brand";
import { ContactAction } from "./ContactAction";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const { navigation } = siteConfig;
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{navigation.skip}</a>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-navigation" aria-label={navigation.label}>
          {navigation.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-actions flex items-center">
          <ContactAction channel="kakao" className="header-booking button button-dark">
            <MessageCircle size={16} aria-hidden />{navigation.booking}
          </ContactAction>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
