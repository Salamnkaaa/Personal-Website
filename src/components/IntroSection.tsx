import Image from "next/image";
import { site } from "@/lib/site";

export function IntroSection() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-12 px-5 pb-20 pt-4 md:flex-row md:items-end md:gap-16 md:px-8 md:pb-24">
      <div className="min-w-0 flex-1">
        <p className="mb-5 text-xl font-medium text-accent">{site.role}</p>
        <h1 className="font-display text-[clamp(2.6rem,6.1vw,4.9rem)] font-semibold leading-none tracking-[-0.03em] text-balance">
          I fix operations that lose orders.
        </h1>
        <p className="mt-7 max-w-[32em] text-xl leading-normal text-muted">
          Nine years across customer experience, logistics, and growth in Saudi Arabia and Egypt. Today
          I lead about 200 people across six functions.
        </p>
        <div className="mt-9 flex flex-wrap gap-3.5">
          <a
            href="#work"
            className="inline-flex min-h-13 items-center rounded-md bg-accent px-6 text-lg font-semibold text-white transition-colors hover:bg-foreground"
          >
            See the work
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-13 items-center rounded-md border-[1.5px] border-foreground px-6 text-lg font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>
      <Image
        src="/images/portrait.webp"
        alt="Abdelsalam Muhammed smiling, in a denim shirt"
        width={800}
        height={1067}
        priority
        sizes="(min-width: 768px) 465px, 92vw"
        className="aspect-[4/5] w-full rounded-lg object-cover object-[50%_20%] md:w-[41%] md:max-w-[465px]"
      />
    </section>
  );
}
