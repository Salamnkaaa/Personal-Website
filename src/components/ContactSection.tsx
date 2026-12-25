"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const EMAIL = "abdelsalam.elnashartyy@gmail.com";

const contactLinks = [
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdelsalammuhammed/",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/201148311124",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/Salamnkaa",
  },
] as const;

const button =
  "inline-flex min-h-13 items-center rounded-md border-[1.5px] border-white px-6 text-lg font-semibold transition-colors focus-visible:outline-white";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const onCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-accent text-white">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-20 md:px-8 md:pt-22">
        <h2 className="max-w-[13em] font-display text-[clamp(2.4rem,5.6vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance">
          Have an operation that should be doing better?
        </h2>
        <div className="mt-9 flex flex-wrap gap-3.5">
          {contactLinks.map(({ label, href }) => {
            const mail = href.startsWith("mailto:");
            return (
              <a
                key={label}
                href={href}
                target={mail ? undefined : "_blank"}
                rel={mail ? undefined : "noopener noreferrer"}
                className={`${button} ${mail ? "bg-white text-accent hover:bg-accent-soft" : "hover:bg-white hover:text-accent"}`}
              >
                {mail ? "Email me" : label}
              </a>
            );
          })}
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-4">
          <span className="break-all">{EMAIL}</span>
          <button
            type="button"
            onClick={onCopyEmail}
            className="min-h-11 cursor-pointer font-semibold underline underline-offset-4 focus-visible:outline-white"
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </p>
        <p className="mt-14">{site.name}, Maadi, Cairo</p>
      </div>
    </footer>
  );
}
