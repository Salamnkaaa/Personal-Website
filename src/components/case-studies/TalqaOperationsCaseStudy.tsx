import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "One-Week Order Analysis",
    points: [
      "Used one week of orders as the baseline for the model.",
      "Covered hourly timing, order status, and service zones.",
    ],
  },
  {
    number: "02",
    title: "Current State Analysis",
    points: [
      "Delivered vs canceled performance was mapped at a granular level.",
      "Core operational gaps were identified before model design.",
    ],
  },
  {
    number: "03",
    title: "Riyadh Case Study",
    points: [
      "Riyadh was selected as the primary market for the pilot phase.",
      "Demand density and complexity made it ideal for stress-testing.",
    ],
  },
  {
    number: "04",
    title: "Geofencing & Zone Design",
    points: [
      "District clusters were regrouped into efficient delivery zones.",
      "Travel time was reduced through tighter zone boundaries.",
    ],
  },
  {
    number: "05",
    title: "Demand Aggregation",
    points: [
      "Legacy subzones were mapped into the new operational zone model.",
      "Total demand was recalculated per zone for planning accuracy.",
    ],
  },
  {
    number: "06",
    title: "Courier Requirement Modeling",
    points: [
      "Courier requirements were modeled from hourly demand and efficiency.",
      "Output generated couriers-per-hour for every active zone.",
    ],
  },
  {
    number: "07",
    title: "Shift Planning (North-East Riyadh)",
    points: [
      "10-hour and 5-hour shift blocks were designed for coverage balance.",
      "Supply planning aligned base-load and peak-load windows.",
    ],
  },
  {
    number: "08",
    title: "Nationwide Scaling",
    points: [
      "The operating model was deployed across Saudi Arabia.",
      "Execution standards were unified across cities and zones.",
    ],
  },
];

export default function TalqaOperationsCaseStudy() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-6 md:px-8 md:pt-8">
      <section className="border-b border-border pb-12 md:pb-16">
        <Reveal>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground text-base font-medium"
          >
            <span aria-hidden>←</span>
            All work
          </Link>
        </Reveal>
        <Reveal delayMs={80} className="mt-10">
          <h1 className="max-w-4xl text-4xl leading-tight text-foreground md:text-6xl md:leading-[1.05] font-display font-semibold tracking-[-0.03em] text-balance">
            Delivery Operations Optimization - Saudi Arabia
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
            Transforming delivery operations into a structured, data-driven system
          </p>
          <div className="mt-10 inline-flex rounded-lg border border-accent/35 bg-accent-soft px-6 py-3">
            <p className="text-accent text-base font-medium">
              Achieved 99% Fulfillment Rate
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-b border-border py-14 md:py-18">
        <Reveal>
          <h2 className="mb-6 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
            Overview
          </h2>
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              This case focused on optimizing delivery operations through structured system design,
              replacing fragmented execution with measurable planning.
            </p>
            <p>
              The model combined demand analysis, geofenced zoning, and precise courier allocation
              to improve reliability and reduce operational waste.
            </p>
            <p>
              After validation in Riyadh, the framework was scaled across Saudi Arabia as a unified
              operating standard.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-b border-border py-14 md:py-18">
        <Reveal>
          <h2 className="mb-10 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
            Process
          </h2>
        </Reveal>
        <div className="space-y-8">
          {steps.map((step, i) => (
              <Reveal key={step.number} delayMs={i * 40}>
                <article className="rounded-lg border border-border bg-card-elevated p-6 md:p-8">
                  <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                    <p className="text-muted text-base font-medium">
                      Step {step.number}
                    </p>
                  </div>

                  <h3 className="mb-4 text-2xl tracking-tight text-foreground md:text-3xl">
                    {step.title}
                  </h3>

                  <ul className="space-y-2 text-[17px] leading-relaxed text-muted md:text-base">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted/70" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {step.number === "04" ? (
                    <Image
                      src="/images/talqa/riyadh-zones.webp"
                      alt="Riyadh districts regrouped into eight delivery zones"
                      width={1363}
                      height={690}
                      className="mt-7 h-auto w-full rounded-lg border border-border"
                    />
                  ) : null}
                </article>
              </Reveal>
          ))}
        </div>
      </section>

      <section className="border-b border-border py-14 md:py-18">
        <Reveal>
          <h2 className="mb-6 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
            Cost & Profitability Analysis
          </h2>
          <ul className="max-w-3xl space-y-3 text-base leading-relaxed text-muted md:text-lg">
            <li>Evaluated delivery cost per order against customer fee structure.</li>
            <li>Ensured the operational model remained financially sustainable at scale.</li>
            <li>Balanced courier supply strategy with profitability targets.</li>
            <li>Validated that higher fulfillment did not create cost inefficiency.</li>
          </ul>
        </Reveal>
      </section>

      <section className="py-14 md:py-18">
        <Reveal>
          <h2 className="mb-8 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
            Results
          </h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "99% Fulfillment Rate",
            "Reduced cancellations",
            "Optimized courier utilization",
            "Improved peak performance",
            "Sustainable delivery cost model",
          ].map((result, i) => (
            <Reveal key={result} delayMs={i * 40}>
              <div className="rounded-lg border border-border bg-card p-6 md:p-7">
                <p className="text-base leading-relaxed text-foreground md:text-lg">{result}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
