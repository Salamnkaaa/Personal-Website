import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 px-5 py-4 md:px-8 md:py-5">
      <Link href="/" className="py-2.5 text-lg font-semibold text-foreground hover:text-accent">
        {site.name}
      </Link>
      <nav className="flex flex-wrap gap-x-7" aria-label="Primary">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="py-2.5 text-foreground hover:text-accent">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
