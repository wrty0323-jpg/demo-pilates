import { ChevronUp } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Brand } from "./Brand";

export function Footer() {
  const { footer } = siteConfig;
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <Brand />
        <div className="footer-note"><p>{footer.copyright}</p>{footer.demoNote && <p>{footer.demoNote}</p>}</div>
        <a className="back-to-top" href="#top"><ChevronUp size={16} aria-hidden />{footer.top}</a>
      </div>
    </footer>
  );
}
