import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AssetFrame from "../layout/AssetFrame";
import type { SiteImage } from "../../data/site-images";

type StoryItem = {
  title: string;
  description: string;
  image: SiteImage;
};

type ImageStorySectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: StoryItem[];
  variant: "split" | "cards";
  link?: {
    label: string;
    href: string;
  };
};

export default function ImageStorySection({
  eyebrow,
  title,
  description,
  items,
  variant,
  link,
}: ImageStorySectionProps) {
  if (variant === "cards") {
    return (
      <section className="border-y border-white/10 bg-transparent py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div
            className="mb-10 grid grid-cols-1 gap-5 md:mb-14 md:grid-cols-[1fr_0.72fr] md:items-end md:gap-12"
            data-reveal
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
                {eyebrow}
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(38px,5vw,62px)] leading-[1.05] tracking-[-0.06em]">
                {title}
              </h2>
            </div>
            <p className="mb-1 max-w-[460px] text-[15px] leading-[1.85] text-muted">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {items.map(({ title: itemTitle, description: itemDescription, image }, index) => (
              <article
                className="group overflow-hidden border border-white/10 bg-[#0b0c19]/85 transition duration-300 hover:-translate-y-1 hover:border-[#53d7ff]/40"
                key={itemTitle}
                data-reveal
              >
                <AssetFrame
                  asset={image}
                  className="aspect-[4/3] border-b border-white/10"
                  fallback={
                    <div className="absolute inset-0 grid place-items-center bg-[#101020] text-[12px] text-muted">
                      CoefficientSoft
                    </div>
                  }
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="grid size-10 place-items-center border border-[#53d7ff]/35 bg-[#087fff]/10 text-[10px] text-[#53d7ff]">
                      0{index + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-gradient-to-r from-[#53d7ff]/50 to-transparent"
                    />
                  </div>
                  <h3 className="mb-3 text-[20px] font-semibold leading-[1.25]">
                    {itemTitle}
                  </h3>
                  <p className="mb-0 text-[14px] leading-[1.75] text-muted">
                    {itemDescription}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {link && (
            <Link
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-[#53d7ff]/45 pb-1.5 text-[13px] font-semibold text-[#d8e8f8] transition hover:border-[#ff28b9] hover:text-white"
              href={link.href}
            >
              {link.label} <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          )}
        </div>
      </section>
    );
  }

  const [primaryImage, ...contentItems] = items;

  return (
    <section className="border-y border-white/10 bg-transparent py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-stretch gap-8 px-5 sm:px-8 md:grid-cols-[0.92fr_1.08fr] md:gap-12">
        <AssetFrame
          asset={primaryImage.image}
          className="relative min-h-[360px] overflow-hidden border border-white/10 bg-[#0d0f20]/85 md:min-h-full"
          fallback={
            <div className="absolute inset-0 grid place-items-center bg-[#101020] text-[12px] text-muted">
              CoefficientSoft
            </div>
          }
          sizes="(max-width: 768px) 100vw, 46vw"
        />

        <div className="flex flex-col justify-center">
          <div data-reveal>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">
              {eyebrow}
            </span>
            <h2 className="mb-0 mt-4 text-[clamp(38px,5vw,62px)] leading-[1.05] tracking-[-0.06em]">
              {title}
            </h2>
            <p className="mb-0 mt-5 max-w-[570px] text-[15px] leading-[1.85] text-muted">
              {description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {contentItems.map(({ title: itemTitle, description: itemDescription }, index) => (
              <article
                className="relative overflow-hidden border border-white/10 bg-[#0b0c19]/80 p-5"
                key={itemTitle}
                data-reveal
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#53d7ff] via-[#087fff] to-transparent"
                />
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="grid size-9 place-items-center border border-[#53d7ff]/35 bg-[#087fff]/10 text-[10px] text-[#53d7ff]">
                    0{index + 1}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                </div>
                <h3 className="mb-2 text-[17px] font-semibold">{itemTitle}</h3>
                <p className="mb-0 text-[13px] leading-[1.7] text-muted">
                  {itemDescription}
                </p>
              </article>
            ))}
          </div>

          {link && (
            <Link
              className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-[#53d7ff]/45 pb-1.5 text-[13px] font-semibold text-[#d8e8f8] transition hover:border-[#ff28b9] hover:text-white"
              href={link.href}
            >
              {link.label} <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
