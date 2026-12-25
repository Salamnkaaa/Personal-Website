import { experience } from "@/lib/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:grid-cols-[260px_1fr] md:gap-[72px] md:px-8 md:py-24"
    >
      <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.02em]">
        Experience
      </h2>
      <div>
        <ol className="divide-y divide-border">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.dates}`}
              className="flex flex-col gap-x-6 gap-y-1 py-6 first:pt-0 md:flex-row md:justify-between"
            >
              <div>
                <h3 className="text-[22px] font-semibold leading-snug">{job.role}</h3>
                <p className="mt-1 text-lg text-muted">
                  {job.company}, {job.place}
                </p>
              </div>
              <p className="shrink-0 text-lg text-muted">{job.dates}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-lg text-muted">
          I work in Metabase, Airtable, Tableau, Jira, Google Sheets, and Claude.
        </p>
      </div>
    </section>
  );
}
