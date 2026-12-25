import { Reveal } from "@/components/Reveal";
import { experience } from "@/lib/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="mb-28 scroll-mt-24 md:mb-36" aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className="mb-10 text-[13px] font-medium uppercase tracking-[0.22em] text-muted"
      >
        Experience
      </h2>
      <ol className="border-t border-border">
        {experience.map((job) => (
          <li key={`${job.company}-${job.dates}`} className="border-b border-border py-7">
            <Reveal className="grid gap-2 md:grid-cols-[13rem_1fr] md:gap-8">
              <p className="text-sm text-muted md:pt-1">{job.dates}</p>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">
                  {job.role}, {job.company}
                </h3>
                <p className="mt-1 text-sm text-muted">{job.place}</p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-foreground/85">
                  {job.summary}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
