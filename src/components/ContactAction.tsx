"use client";

import type { ReactNode } from "react";
import { siteConfig, type ContactChannel } from "@/config/siteConfig";

type Props = { channel: ContactChannel; className?: string; children: ReactNode };

export function ContactAction({ channel, className, children }: Props) {
  const href = siteConfig.contact.channels[channel];
  if (href) {
    const external = channel !== "phone";
    return (
      <a href={href} className={className} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <button className={className} type="button" aria-haspopup="dialog" aria-controls="contact-demo"
      onClick={() => (document.getElementById("contact-demo") as HTMLDialogElement | null)?.showModal()}>
      {children}
    </button>
  );
}
