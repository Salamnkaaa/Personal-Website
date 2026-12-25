import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const bigNumber =
  "font-display text-[clamp(3.75rem,8.4vw,6.75rem)] font-semibold leading-none tracking-[-0.04em] text-accent";
const caseLink =
  "mt-4 inline-block py-2.5 font-semibold text-accent underline underline-offset-4 hover:text-foreground";

const fulfillment = [
  { label: "Before", value: 50, color: "bg-[#7d8baa]" },
  { label: "After", value: 99, color: "bg-accent" },
] as const;

const otherWork = [
  {
    title: "~1M SAR a month",
    body: "saved by building our own live chat, quality, and ticketing systems",
    href: "/projects/live-chat-system",
  },
  {
    title: "200+ stores",
    body: "joined our 1-hour B2B delivery service in two months",
    href: "/projects/b2b-express-delivery",
  },
  {
    title: "Nashmi CX",
    body: "a BPO company I founded, serving Noon, Namshi, Trendyol, and others",
    href: "/projects/nashmi-cx",
  },
  {
    title: "Bike car wash",
    body: "a working booking app and admin dashboard, built as an MVP in Cairo",
    href: "/projects/bike-powered-car-wash-mvp",
  },
] as const;

export function WorkSection() {
  return (
    <section id="work" className="bg-card py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <h2 className="mb-12 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.02em] text-balance md:mb-14">
          What changed when I ran it
        </h2>

        <Reveal>
          <article className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-[72px]">
            <div>
              <p className={bigNumber}>50 to 99%</p>
              <h3 className="mt-5 text-2xl font-semibold leading-snug">
                Order fulfillment, Talqa Logistics
              </h3>
              <p className="mt-3 max-w-[32em] text-lg text-muted">
                Moved drivers from freelance work to fixed-salary shifts, planned by zone and hour.
                Started in Riyadh, then rolled out across Saudi Arabia.
              </p>
              <Link href="/projects/talqa-operations" className={caseLink}>
                Read the Talqa case
              </Link>
            </div>
            <div
              role="img"
              aria-label="Bar chart: fulfillment 50 percent before, 99 percent after"
              className="flex flex-col gap-7 rounded-lg bg-background px-6 py-10 md:px-9 md:py-11"
            >
              {fulfillment.map((b) => (
                <div key={b.label}>
                  <div className="mb-2.5 flex justify-between text-lg">
                    <span>{b.label}</span>
                    <span className="font-semibold">{b.value}%</span>
                  </div>
                  <div className="h-13 overflow-hidden rounded bg-[#dbe2ee]">
                    <div className={`h-full rounded ${b.color}`} style={{ width: `${b.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article className="mt-20 grid items-center gap-10 md:mt-26 md:grid-cols-[1fr_1.1fr] md:gap-[72px]">
            <div className="md:order-2">
              <p className={bigNumber}>+500%</p>
              <h3 className="mt-5 text-2xl font-semibold leading-snug">
                Daily customer orders, Nangah Sawa
              </h3>
              <p className="mt-3 max-w-[32em] text-lg text-muted">
                A loyalty program where restaurants fund the offer and customers come back for the next
                one. I led the model, the sales teams, and the rollout.
              </p>
              <Link href="/projects/grow-together" className={caseLink}>
                Read the Nangah Sawa case
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/images/grow-together/channel-01.webp"
                alt="Shgardi campaign poster for Shawermagy"
                width={900}
                height={1600}
                sizes="(min-width: 768px) 260px, 45vw"
                className="aspect-[9/14] w-full rounded-lg object-cover"
              />
              <Image
                src="/images/grow-together/channel-02.webp"
                alt="Shgardi campaign poster for Chicket"
                width={900}
                height={1600}
                sizes="(min-width: 768px) 260px, 45vw"
                className="aspect-[9/14] w-full rounded-lg object-cover"
              />
            </div>
          </article>
        </Reveal>

        <ul className="mt-20 grid md:mt-26 md:grid-cols-2 md:gap-x-[72px]">
          {otherWork.map((w) => (
            <li key={w.href} className="border-t-[1.5px] border-foreground">
              <Link href={w.href} className="group block py-7">
                <h3 className="font-display text-[clamp(1.9rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:text-accent">
                  {w.title}
                </h3>
                <p className="mt-2 text-lg text-muted">{w.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
