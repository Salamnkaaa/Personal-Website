import { HeroPhotoSlider } from "@/components/HeroPhotoSlider";
import { Reveal } from "@/components/Reveal";
import { headlineStats } from "@/lib/experience";
import { site } from "@/lib/site";

export function IntroSection() {
  return (
    <section className="mb-28 md:mb-36" aria-labelledby="intro-lead">
      <div className="flex flex-col items-stretch gap-12 md:flex-row md:items-center md:gap-14 lg:gap-20">
        <Reveal className="mx-auto md:mx-0">
          <HeroPhotoSlider />
        </Reveal>

        <div className="min-w-0 flex-1">
          <p className="text-base font-medium text-accent">{site.role}</p>
          <h1
            id="intro-lead"
            className="mt-3 text-4xl font-medium leading-tight tracking-tight text-foreground md:text-5xl"
          >
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/90 md:text-xl md:leading-relaxed">
            I run and build operations across customer experience, logistics, and growth in Saudi Arabia
            and Egypt. I find what&apos;s broken, fix it, and scale what works.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#selected-work"
              className="inline-flex items-center rounded-sm bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-sm border border-border bg-card-elevated px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-muted/50"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <dl className="mt-14 grid gap-4 sm:grid-cols-3">
        {headlineStats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col-reverse justify-end rounded-sm border border-border bg-card p-6"
          >
            <dt className="mt-2 text-sm leading-relaxed text-muted">{s.label}</dt>
            <dd className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
