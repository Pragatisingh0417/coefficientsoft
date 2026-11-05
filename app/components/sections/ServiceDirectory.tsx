import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DivisionService } from "../../data/division-services";

type ServiceDirectoryProps = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  services: DivisionService[];
  href: string;
};

export default function ServiceDirectory({
  id,
  title,
  eyebrow,
  description,
  services,
  href,
}: ServiceDirectoryProps) {
  return (
    <article
      aria-labelledby={`${id}-title`}
      className="min-w-0 border border-white/10 bg-[#0b0c19]/65 p-5 sm:p-7"
      id={id}
    >
      <div className="mb-7">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
            {eyebrow}
          </span>
          <h3
            className="mb-0 mt-3 text-[clamp(25px,3vw,34px)] leading-[1.08] tracking-[-0.045em]"
            id={`${id}-title`}
          >
            {title}
          </h3>
        </div>
        <p className="mb-7 max-w-[420px] text-[13px] leading-[1.8] text-muted">
          {description}
        </p>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
        {services.map(({ id, title: serviceTitle, summary, icon: Icon }) => (
          <li
            className="group min-w-0 border border-white/[0.07] bg-[#070812]/55 p-4 transition-colors hover:border-[#53d7ff]/30"
            key={id}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center border border-[#53d7ff]/25 text-[#76dfff]">
                <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h4 className="mb-1 text-[14px] font-semibold">{serviceTitle}</h4>
                <p className="mb-2 text-[11px] leading-[1.65] text-muted">
                  {summary}
                </p>
                <Link
                  className="inline-flex min-h-8 items-center gap-1.5 text-[11px] font-medium text-[#d5e8ff] transition-colors group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                  href={`${href}#${id}`}
                >
                  Learn more <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Link
        className="mt-6 inline-flex min-h-10 items-center gap-2 text-[12px] font-semibold text-[#d5e8ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        href={href}
      >
        Explore {title} <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}