import Link from "next/link";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#selected-work", label: "Work" },
  { href: "/#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <Link
          href="/#top"
          className="text-[13px] font-medium tracking-[0.12em] text-foreground transition-colors hover:text-muted"
        >
          <span aria-hidden>AM</span>
          <span className="sr-only">Abdelsalam Muhammed, home</span>
        </Link>
        <nav className="flex items-center gap-4 sm:gap-8" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium tracking-[0.08em] text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
