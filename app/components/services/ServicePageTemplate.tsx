import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleCheck,
  Code2,
  Cpu,
  Database,
  Layers3,
  Server,
  Sparkles,
} from "lucide-react";
import AssetFrame from "../layout/AssetFrame";
import ContactForm from "../sections/ContactForm";
import { projects } from "../../data/projects";
import { getCategoryById, getRelatedServices } from "../../data/service-config";
import type { ServiceConfig } from "../../data/service-config";
import { siteConfig } from "../../data/site-config";
import ServiceIcon from "./ServiceIcon";

export default function ServicePageTemplate({
  service,
}: {
  service: ServiceConfig;
}) {
  const category = getCategoryById(service.category);
  const relatedServices = getRelatedServices(service);
  const portfolioProjects = projects.filter(({ slug }) =>
    service.portfolioSlugs.includes(slug)
  );
  const hue =
    service.slug
      .split("")
      .reduce((total, character) => total + character.charCodeAt(0), 0) %
      360;
  const pageUrl = `${siteConfig.url}/services/${service.slug}`;
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: pageUrl,
      },
    ],
  };
  const serviceData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.seoDescription,
    url: pageUrl,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: "Worldwide",
  };

  return (
    <main className="service-detail-page overflow-hidden">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData) }}
        type="application/ld+json"
      />

      <section
        className="relative isolate border-b border-white/10 px-5 py-5 sm:px-8 md:py-7"
        data-reveal
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(circle at 78% 28%, hsla(${hue}, 85%, 60%, .18), transparent 33%), radial-gradient(circle at 18% 82%, rgba(255,40,185,.10), transparent 30%)`,
          }}
        />
        <div className="mx-auto w-full max-w-[1200px]">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="m-0 flex flex-wrap items-center gap-2 p-0 text-[12px] text-[#9da8ba]">
              <li>
                <Link className="hover:text-white" href="/">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li>
                <Link className="hover:text-white" href="/services">Services</Link>
              </li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li aria-current="page" className="text-[#d7e3f2]">{service.name}</li>
            </ol>
          </nav>

          {service.heroLayout === "full" && service.heroImage ? (
            <div className="relative min-h-[520px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,.32)] md:min-h-[620px] md:rounded-[34px]">
              <Image
                alt={service.heroImageAlt ?? `${service.name} service`}
                className="object-cover"
                fill
                priority
                sizes="100vw"
                src={service.heroImage}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,8,18,.94)_0%,rgba(7,8,18,.78)_44%,rgba(7,8,18,.20)_72%,rgba(7,8,18,.42)_100%),linear-gradient(0deg,rgba(7,8,18,.70),transparent_42%)]"
              />
              <div className="relative flex min-h-[520px] items-end px-6 py-10 sm:px-10 md:min-h-[620px] md:items-center md:px-14 md:py-16">
                <div className="max-w-[740px]">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                    {category?.name ?? "Digital Service"}
                  </span>
                  <h1 className="mb-5 mt-4 max-w-[760px] text-[clamp(42px,6vw,78px)] leading-[1.02] tracking-[-0.065em]">
                    {service.h1}
                  </h1>
                  <p className="mb-0 max-w-[650px] text-[17px] leading-[1.85] text-[#d6dde8]">
                    {service.intro}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      className="inline-flex min-h-12 items-center gap-2.5 border border-[#53d7ff]/40 bg-[#087fff] px-5 text-[14px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2690ff]"
                      href={service.heroPrimaryCta?.href ?? "#service-enquiry"}
                    >
                      {service.heroPrimaryCta?.label ?? "Get a Free Quote"}
                      <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                    {service.heroSecondaryCta ? (
                      <Link
                        className="inline-flex min-h-12 items-center gap-2.5 border border-white/25 bg-[#090b18]/35 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:border-[#53d7ff]/50 hover:bg-[#087fff]/10"
                        href={service.heroSecondaryCta.href}
                      >
                        {service.heroSecondaryCta.label}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        className="inline-flex min-h-12 items-center gap-2.5 border border-white/25 bg-[#090b18]/35 px-5 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:border-[#53d7ff]/50 hover:bg-[#087fff]/10"
                        href="/portfolio"
                      >
                        View Our Work <ArrowUpRight size={17} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 hidden h-px bg-gradient-to-r from-[#53d7ff] via-[#087fff] to-transparent md:block" />
            </div>
          ) : (
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.12fr_0.88fr] md:gap-16">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                {category?.name ?? "Digital Service"}
              </span>
              <h1 className="mb-5 mt-4 max-w-[830px] text-[clamp(42px,6vw,78px)] leading-[1.02] tracking-[-0.065em]">
                {service.h1}
              </h1>
              <p className="mb-0 max-w-[690px] text-[17px] leading-[1.85] text-[#c7cedb]">
                {service.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  className="inline-flex min-h-12 items-center gap-2.5 border border-[#53d7ff]/40 bg-[#087fff] px-5 text-[14px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2690ff]"
                  href="#service-enquiry"
                >
                  Get a Free Quote <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  className="inline-flex min-h-12 items-center gap-2.5 border border-white/15 px-5 text-[14px] font-semibold text-white transition hover:border-[#53d7ff]/50 hover:bg-[#087fff]/10"
                  href="/portfolio"
                >
                  View Our Work <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {service.heroImage ? (
              <div className="relative min-h-[340px] overflow-hidden border border-white/10 bg-[#0d0f20]/85 shadow-[0_26px_70px_rgba(0,0,0,.28)] md:min-h-[430px]">
                <Image
                  alt={service.heroImageAlt ?? `${service.name} service`}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  src={service.heroImage}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,18,.08),rgba(7,8,18,.26)_55%,rgba(7,8,18,.78))]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5">
                  <span className="border border-white/15 bg-[#090b18]/80 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#d5e8ff] backdrop-blur-sm">
                    {category?.name}
                  </span>
                  <span className="text-[11px] font-medium text-white">
                    CoefficientSoft
                  </span>
                </div>
              </div>
            ) : (
              <div
                aria-label={`${service.name} visual`}
                className="relative min-h-[300px] overflow-hidden border border-white/10 bg-[#0d0f20]/85 p-7 shadow-[0_26px_70px_rgba(0,0,0,.28)]"
                role="img"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(83,215,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(83,215,255,.07) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />
                <div className="relative flex min-h-[245px] items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute size-[190px] rounded-full border border-[#53d7ff]/45"
                  />
                  <div className="relative grid size-[118px] place-items-center border border-white/15 bg-[#101020]/95 shadow-[0_0_45px_rgba(8,127,255,.18)]">
                    <ServiceIcon
                      brandAsset={service.brandAsset}
                      className="text-[#53d7ff]"
                      icon={service.icon}
                      label={service.name}
                      size={62}
                      decorative={false}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
          )}
        </div>
      </section>

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">INTRODUCTION</span>
            <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
              {service.overviewHeading ?? "A clear plan for the work that matters."}
            </h2>
          </div>
          <div>
            <p className="mb-0 text-[16px] leading-[1.9] text-[#c5ccda]">{service.overview}</p>
          </div>
        </div>
      </section>

      {service.detailCards && service.detailCards.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                PRODUCT &amp; PLATFORM DETAILS
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                The practical details that shape a dependable platform.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.detailCards.map(({ title, description }, index) => (
                <article
                  className="relative overflow-hidden border border-white/10 bg-[linear-gradient(135deg,rgba(14,18,34,.92),rgba(9,11,24,.86))] p-5"
                  key={title}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#53d7ff] via-[#087fff] to-transparent"
                  />
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="grid size-9 place-items-center border border-[#53d7ff]/30 text-[10px] text-[#53d7ff]">
                      0{index + 1}
                    </span>
                    <CircleCheck
                      aria-hidden="true"
                      className="text-[#53d7ff]"
                      size={18}
                    />
                  </div>
                  <h3 className="mb-2 text-[18px] font-semibold">{title}</h3>
                  <p className="mb-0 text-[13px] leading-[1.7] text-[#bdc6d6]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-10 max-w-[760px]">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">OUR SOLUTIONS</span>
            <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
              {service.solutionsHeading ?? "The essential pieces of the service."}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {service.solutions.map(({ title, description }, index) => (
              <article className="card-depth border border-white/10 bg-[#101020]/85 p-6" key={title}>
                <span className="mb-5 grid size-10 place-items-center border border-[#53d7ff]/30 text-[11px] text-[#53d7ff]">0{index + 1}</span>
                <h3 className="mb-3 text-[20px] font-semibold">{title}</h3>
                <p className="mb-0 text-[14px] leading-[1.75] text-[#bdc6d6]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {service.operationsComparison && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[820px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">MANUAL OPERATIONS VS SMART SOFTWARE</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                Replace fragmented work with one connected system.
              </h2>
              <p className="mb-0 mt-4 text-[14px] leading-[1.8] text-muted">
                A visual comparison of the operational friction that software can remove.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {[
                {
                  ...service.operationsComparison.traditional,
                  tone: "red",
                },
                {
                  ...service.operationsComparison.smart,
                  tone: "cyan",
                },
              ].map(({ title, image, imageAlt, items, tone }) => (
                <article
                  className="overflow-hidden border border-white/10 bg-[#0b0c19]/85"
                  key={title}
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      alt={imageAlt}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      src={image}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#090b18] via-transparent to-transparent"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="mb-5 text-[21px] font-semibold">{title}</h3>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {items.map((item) => (
                        <li
                          className="flex items-center gap-3 text-[14px] text-[#d2d9e5]"
                          key={item}
                        >
                          <CircleCheck
                            aria-hidden="true"
                            className={
                              tone === "red"
                                ? "shrink-0 text-[#ff6b78]"
                                : "shrink-0 text-[#53d7ff]"
                            }
                            size={18}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.architectureDiagram && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[820px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">
                COMPLETE SAAS PRODUCT ARCHITECTURE
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                One platform. Secure tenant separation. Shared infrastructure.
              </h2>
            </div>
            <div className="relative overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(8,127,255,.18),transparent_34%),linear-gradient(120deg,rgba(10,13,28,.96),rgba(15,10,31,.92))] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(83,215,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(83,215,255,.08) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.7fr_1.2fr_1fr]">
                <div className="grid gap-3">
                  {service.architectureDiagram.organizations.map((organization) => (
                    <div
                      className="border border-white/10 bg-[#090b18]/75 px-4 py-4 text-[13px] font-semibold text-[#dce7f5] backdrop-blur-sm"
                      key={organization}
                    >
                      {organization}
                    </div>
                  ))}
                </div>
                <div className="relative mx-auto w-full max-w-[410px] border border-[#53d7ff]/35 bg-[#087fff]/10 p-6 text-center shadow-[0_0_55px_rgba(8,127,255,.16)] backdrop-blur-md">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-[18%] top-0 h-px bg-gradient-to-r from-transparent via-[#53d7ff] to-transparent"
                  />
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#53d7ff]">
                    Shared application infrastructure
                  </span>
                  <h3 className="mb-3 mt-4 text-[26px] font-semibold">
                    {service.architectureDiagram.platformTitle}
                  </h3>
                  <p className="mb-0 text-[13px] leading-[1.7] text-[#bdc6d6]">
                    {service.architectureDiagram.platformDescription}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {service.architectureDiagram.nodes.map((node, index) => (
                    <div
                      className="flex min-h-[74px] items-center gap-3 border border-white/10 bg-[#090b18]/75 p-4 text-[12px] font-medium text-[#dce7f5] backdrop-blur-sm"
                      key={node}
                    >
                      <span className="grid size-7 shrink-0 place-items-center border border-[#53d7ff]/30 text-[9px] text-[#53d7ff]">
                        0{index + 1}
                      </span>
                      {node}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.businessModels && service.businessModels.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                SAAS BUSINESS MODELS
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                Choose the model that matches how customers receive value.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.businessModels.map(({ title, description }, index) => (
                <article
                  className="group border border-white/10 bg-[linear-gradient(135deg,rgba(14,18,34,.92),rgba(9,11,24,.86))] p-5 transition hover:-translate-y-1 hover:border-[#53d7ff]/45"
                  key={title}
                >
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="grid size-9 place-items-center border border-[#53d7ff]/30 text-[10px] text-[#53d7ff]">
                      0{index + 1}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-[#53d7ff]"
                      size={17}
                    />
                  </div>
                  <h3 className="mb-2 text-[19px] font-semibold">{title}</h3>
                  <p className="mb-0 text-[13px] leading-[1.7] text-[#bdc6d6]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.integrationGroups && service.integrationGroups.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                PLATFORMS &amp; TOOLS
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                Platforms and tools we can integrate.
              </h2>
              <p className="mb-0 mt-4 text-[14px] leading-[1.8] text-muted">
                Exact platform support and account requirements are confirmed during discovery.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {service.integrationGroups.map((group) => (
                <article
                  className="border border-white/10 bg-[#0b0c19]/80 p-5"
                  key={group.title}
                >
                  <h3 className="mb-5 text-[18px] font-semibold">{group.title}</h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {group.items.map(({ name, asset }) => (
                      <div
                        className="flex min-h-[86px] flex-col items-center justify-center gap-3 border border-white/10 bg-[#101020]/80 p-3 text-center"
                        key={name}
                      >
                        <Image
                          alt={`${name} logo`}
                          className="object-contain drop-shadow-[0_0_12px_rgba(255,255,255,.12)]"
                          height={34}
                          src={asset}
                          width={34}
                        />
                        <span className="text-[11px] font-medium text-[#dce5ef]">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.connectedDiagram && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">
                HOW API INTEGRATION WORKS
              </span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                {service.connectedDiagram.title}
              </h2>
              <p className="mb-0 mt-4 text-[14px] leading-[1.8] text-muted">
                {service.connectedDiagram.description}
              </p>
            </div>
            <div className="relative min-h-[430px] overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_50%_50%,rgba(8,127,255,.18),transparent_30%),linear-gradient(120deg,rgba(10,13,28,.96),rgba(15,10,31,.92))] p-5">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(83,215,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(83,215,255,.08) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <div className="integration-pulse absolute left-1/2 top-1/2 z-10 grid size-[150px] -translate-x-1/2 -translate-y-1/2 place-items-center border border-[#53d7ff]/45 bg-[#087fff]/15 text-center shadow-[0_0_65px_rgba(8,127,255,.24)] backdrop-blur-md">
                <div>
                  <Layers3
                    aria-hidden="true"
                    className="mx-auto mb-3 text-[#53d7ff]"
                    size={25}
                  />
                  <span className="block text-[14px] font-semibold">
                    Integration
                  </span>
                  <span className="block text-[11px] text-[#9fb0c5]">
                    Layer
                  </span>
                </div>
              </div>
              {service.connectedDiagram.nodes.map((node, index) => {
                const positions = [
                  "left-[5%] top-[8%]",
                  "right-[5%] top-[8%]",
                  "left-[5%] top-[43%]",
                  "right-[5%] top-[43%]",
                  "left-[14%] bottom-[8%]",
                  "right-[14%] bottom-[8%]",
                ];
                return (
                  <div
                    className={`absolute z-10 ${positions[index % positions.length]} flex min-h-[58px] items-center gap-3 border border-white/10 bg-[#090b18]/85 px-4 py-3 text-[12px] font-medium text-[#dce7f5] backdrop-blur-md`}
                    key={node}
                  >
                    <span className="size-2 shrink-0 rounded-full bg-[#53d7ff] shadow-[0_0_14px_rgba(83,215,255,.8)]" />
                    {node}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {service.integrationUseCases &&
        service.integrationUseCases.length > 0 && (
          <section
            className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
            data-reveal
          >
            <div className="mx-auto w-full max-w-[1200px]">
              <div className="mb-10 max-w-[760px]">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                  REAL-WORLD INTEGRATION USE CASES
                </span>
                <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                  Practical connections for everyday operations.
                </h2>
              </div>
              <div className="overflow-hidden border border-white/10">
                {service.integrationUseCases.map(({ industry, example }) => (
                  <div
                    className="grid grid-cols-1 border-b border-white/10 last:border-b-0 sm:grid-cols-[0.7fr_1.3fr]"
                    key={industry}
                  >
                    <div className="px-5 py-5 text-[14px] font-semibold text-white">
                      {industry}
                    </div>
                    <div className="border-t border-white/10 px-5 py-5 text-[13px] leading-[1.7] text-[#c5ccda] sm:border-l sm:border-t-0">
                      {example}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      {service.comparison && service.comparison.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">UNIQUE SECTION</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                Custom-built vs template-based website
              </h2>
              <p className="mb-0 mt-4 text-[14px] leading-[1.8] text-muted">
                A direct comparison of the long-term flexibility, ownership, and performance tradeoffs.
              </p>
            </div>
            <div className="overflow-hidden border border-white/10">
              <div className="grid grid-cols-1 border-b border-white/10 bg-[#101020]/90 sm:grid-cols-[0.8fr_1.1fr_1.1fr]">
                <div className="hidden px-5 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8992a7] sm:block">Area</div>
                <div className="border-t border-white/10 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#53d7ff] sm:border-l sm:border-t-0">Custom-built website</div>
                <div className="border-t border-white/10 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#cf93ff] sm:border-l sm:border-t-0">Template-based website</div>
              </div>
              {service.comparison.map(({ title, custom, template }) => (
                <div className="grid grid-cols-1 border-b border-white/10 last:border-b-0 sm:grid-cols-[0.8fr_1.1fr_1.1fr]" key={title}>
                  <div className="px-5 py-5 text-[14px] font-semibold text-white">{title}</div>
                  <div className="border-t border-white/10 px-5 py-5 text-[13px] leading-[1.7] text-[#c5ccda] sm:border-l sm:border-t-0">{custom}</div>
                  <div className="border-t border-white/10 px-5 py-5 text-[13px] leading-[1.7] text-[#c5ccda] sm:border-l sm:border-t-0">{template}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">{service.benefitsEyebrow ?? "BUSINESS BENEFITS"}</span>
            <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">{service.benefitsHeading ?? "What the work is designed to improve."}</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {service.benefits.map((benefit, index) => (
              <article
                className={`group relative isolate min-h-[150px] overflow-hidden border border-white/10 bg-[linear-gradient(145deg,rgba(16,16,32,.92),rgba(9,11,24,.86))] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#53d7ff]/45 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                key={benefit}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#53d7ff] via-[#087fff] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-7 -top-8 size-28 rounded-full bg-[#087fff]/10 blur-2xl transition group-hover:bg-[#53d7ff]/15"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <span className="grid size-9 place-items-center border border-[#53d7ff]/35 bg-[#087fff]/10 text-[10px] text-[#53d7ff]">
                    0{index + 1}
                  </span>
                  <CircleCheck aria-hidden="true" className="shrink-0 text-[#53d7ff]" size={19} />
                </div>
                <h3 className="relative mb-0 mt-7 text-[16px] font-semibold leading-[1.35] text-[#edf4fc]">
                  {benefit}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {service.keyFeatures && service.keyFeatures.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">KEY FEATURES</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">Built for a dependable, useful website.</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {service.keyFeatures.map((feature) => (
                <div className="flex min-h-[96px] items-center gap-3 border border-white/10 bg-[#101020]/80 p-4" key={feature}>
                  <CircleCheck aria-hidden="true" className="shrink-0 text-[#53d7ff]" size={18} />
                  <span className="text-[13px] font-medium text-[#d8e1ed]">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">TECHNOLOGIES &amp; TOOLS</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">Chosen for the task, not the trend.</h2>
            </div>
            <p className="mb-0 max-w-[410px] text-[14px] leading-[1.8] text-muted">The final stack is agreed from the project requirements, maintainability, integrations, and team capacity.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {service.technologies.map((technology, index) => (
              <article
                className={`group relative min-h-[112px] overflow-hidden border border-white/10 bg-[linear-gradient(135deg,rgba(12,18,35,.92),rgba(9,11,24,.86))] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#53d7ff]/45 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                key={technology}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#53d7ff]/50 to-transparent"
                />
                <div className="flex h-full items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center border border-[#53d7ff]/25 bg-[#087fff]/10 text-[#53d7ff]">
                      {index % 5 === 0 ? (
                        <Code2 aria-hidden="true" size={19} />
                      ) : index % 5 === 1 ? (
                        <Layers3 aria-hidden="true" size={19} />
                      ) : index % 5 === 2 ? (
                        <Server aria-hidden="true" size={19} />
                      ) : index % 5 === 3 ? (
                        <Cpu aria-hidden="true" size={19} />
                      ) : (
                        <Database aria-hidden="true" size={19} />
                      )}
                    </span>
                    <span className="text-[15px] font-semibold text-[#e8edf5]">{technology}</span>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center border border-[#53d7ff]/30 text-[10px] text-[#53d7ff]">
                    0{index + 1}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {service.architecture && service.architecture.length > 0 && (
        <section
          className="relative isolate overflow-hidden border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          {service.architectureImage && (
            <>
              <Image
                alt={service.architectureImageAlt ?? `${service.name} architecture`}
                className="object-cover"
                fill
                sizes="100vw"
                src={service.architectureImage}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,8,18,.94),rgba(7,8,18,.72)_54%,rgba(7,8,18,.88)),linear-gradient(0deg,rgba(7,8,18,.80),rgba(7,8,18,.28))]"
              />
            </>
          )}
          <div className="relative z-10 mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">SOFTWARE ARCHITECTURE</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                A connected foundation for the whole system.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {service.architecture.map(({ title, description }, index) => (
                <article
                  className={`relative min-h-[210px] overflow-hidden border border-white/15 bg-[#090b18]/72 p-5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#53d7ff]/45 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                  key={title}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#53d7ff] via-[#087fff]/70 to-transparent"
                  />
                  <div className="flex h-full flex-col">
                    <div className="flex items-center gap-3">
                      <h3 className="m-0 min-w-0 flex-1 text-[19px] font-semibold">{title}</h3>
                      <span className="grid size-9 shrink-0 place-items-center border border-[#53d7ff]/35 bg-[#087fff]/10 text-[10px] text-[#53d7ff]">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mb-0 mt-auto pt-10 text-[13px] leading-[1.7] text-[#d1d9e5]">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-10 max-w-[720px]">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">PROCESS</span>
            <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">A clear path from first conversation to release.</h2>
          </div>
          <ol className={`m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 ${service.process.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {service.process.map(({ title, description }, index) => (
              <li className="border border-white/10 bg-[#0b0c19]/75 p-5" key={title}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#53d7ff]/35 text-[11px] text-[#53d7ff]">0{index + 1}</span>
                  <h3 className="m-0 min-w-0 flex-1 text-[18px] font-semibold">{title}</h3>
                  <Sparkles aria-hidden="true" className="shrink-0 text-[#53d7ff]" size={17} />
                </div>
                <p className="mb-0 text-[13px] leading-[1.7] text-[#bdc6d6]">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        {service.industriesImage ? (
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-stretch md:gap-12">
            <div className="relative min-h-[360px] overflow-hidden border border-white/10 md:min-h-full">
              <Image
                alt={service.industriesImageAlt ?? `${service.name} industries`}
                className="object-cover"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                src={service.industriesImage}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,18,.12),rgba(7,8,18,.70)),linear-gradient(90deg,rgba(8,127,255,.12),transparent)]"
              />
              <span className="absolute bottom-5 left-5 border border-white/15 bg-[#090b18]/75 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#d5e8ff] backdrop-blur-sm">
                Industry-ready systems
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">INDUSTRIES SERVED</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">Useful across different kinds of work.</h2>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.industries.map((industry) => (
                  <div className="flex min-h-[96px] items-end border border-white/10 bg-[#101020]/80 p-5 text-[15px] font-medium text-[#d5dde9]" key={industry}>
                    {industry}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">INDUSTRIES SERVED</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">Useful across different kinds of work.</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {service.industries.map((industry) => (
                <div className="flex min-h-[110px] items-end border border-white/10 bg-[#101020]/80 p-5 text-[15px] font-medium text-[#d5dde9]" key={industry}>
                  {industry}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {portfolioProjects.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[730px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">RELATED WORK</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">Relevant concept examples.</h2>
              <p className="mb-0 mt-4 text-[14px] leading-[1.8] text-muted">These are original demonstration concepts, not claimed client projects or measured results.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {portfolioProjects.map((project) => (
                <article className="border border-white/10 bg-[#0b0c19]/80" key={project.slug}>
                  <AssetFrame
                    asset={project.thumbnail}
                    className="aspect-[16/10] border-b border-white/10"
                    fallback={<div className="absolute inset-0 grid place-items-center bg-[#101020] text-[12px] text-muted">Demonstration artwork</div>}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#53d7ff]">Demonstration</span>
                    <h3 className="mb-2 mt-3 text-[20px] font-semibold">{project.title}</h3>
                    <p className="mb-4 text-[13px] leading-[1.7] text-muted">{project.description}</p>
                    <Link className="inline-flex items-center gap-2 text-[12px] text-[#d5e8ff] hover:text-white" href={`/portfolio/${project.slug}`}>
                      View concept <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.maintenance && service.maintenance.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10 max-w-[760px]">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">MAINTENANCE &amp; SUPPORT</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">
                Support that keeps the software useful after launch.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {service.maintenance.map(({ title, description }) => (
                <article
                  className="border border-white/10 bg-[#0b0c19]/80 p-5"
                  key={title}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <CircleCheck
                      aria-hidden="true"
                      className="shrink-0 text-[#53d7ff]"
                      size={18}
                    />
                    <h3 className="m-0 text-[17px] font-semibold">{title}</h3>
                  </div>
                  <p className="mb-0 text-[13px] leading-[1.7] text-[#bdc6d6]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">WHY COEFFICIENTSOFT</span>
            <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">A practical, connected approach.</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(service.whyItems ??
              [
                { title: "Clear scope", description: "The work starts with your goals, constraints, and the decisions that need to be made." },
                { title: "Connected thinking", description: "Design, engineering, content, and growth are considered together where they affect the same journey." },
                { title: "Maintainable delivery", description: "The approach favors understandable structure, reviewable work, and practical handoff." },
                { title: "Honest communication", description: "Responsibilities, tradeoffs, and remaining questions are made visible as the work progresses." },
              ]).map(({ title, description }) => (
              <article className="border border-white/10 bg-[#101020]/85 p-5" key={title}>
                <div className="mb-3 flex items-center gap-3">
                  <Check aria-hidden="true" className="text-[#53d7ff]" size={17} />
                  <h3 className="m-0 text-[16px] font-semibold">{title}</h3>
                </div>
                <p className="mb-0 text-[13px] leading-[1.7] text-[#bdc6d6]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section
          className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
          data-reveal
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff55c7]">RELATED SERVICES</span>
              <h2 className="mb-0 mt-4 text-[clamp(34px,4vw,54px)] leading-[1.07] tracking-[-0.055em]">Explore complementary support.</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {relatedServices.map((related) => (
                <Link className="group flex min-h-[120px] items-center gap-4 border border-white/10 bg-[#0b0c19]/75 p-5 transition hover:border-[#53d7ff]/35 hover:bg-[#087fff]/[0.07]" href={`/services/${related.slug}`} key={related.slug}>
                  <span className="grid size-11 shrink-0 place-items-center border border-[#53d7ff]/25 text-[#53d7ff]">
                    <ServiceIcon brandAsset={related.brandAsset} icon={related.icon} label={related.name} size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold text-white">{related.name}</span>
                    <span className="mt-1 block text-[12px] leading-[1.5] text-muted">{related.intro}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="shrink-0 text-[#53d7ff]" size={16} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="border-b border-white/10 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 md:grid-cols-[0.78fr_1.22fr] md:items-stretch md:gap-12">
          <div className="relative min-h-[360px] overflow-hidden border border-white/10 md:min-h-full">
            <Image
              alt={
                service.faqImageAlt ??
                "A team discussing a digital project together"
              }
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              src={
                service.faqImage ??
                "/images/about/aboutCollaboration.jpg"
              }
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,18,.08),rgba(7,8,18,.68)),linear-gradient(90deg,rgba(8,127,255,.12),transparent)]"
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">
                FAQS
              </span>
              <h2 className="mb-0 mt-3 max-w-[420px] text-[clamp(30px,4vw,48px)] leading-[1.08] tracking-[-0.05em]">
                Common questions about {service.name}.
              </h2>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-3">
            {service.faqs.slice(0, 5).map(({ question, answer }, index) => (
              <details
                className="group border border-white/10 bg-[#101020]/82 px-5 py-4 transition open:border-[#53d7ff]/35"
                key={question}
              >
                <summary className="cursor-pointer list-none text-[15px] font-semibold text-[#e2e8f2] marker:hidden">
                  <span className="flex items-center gap-4">
                    <span className="grid size-8 shrink-0 place-items-center border border-[#53d7ff]/30 text-[10px] text-[#53d7ff]">
                      0{index + 1}
                    </span>
                    <span className="min-w-0 flex-1">{question}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 shrink-0 transition group-open:rotate-90"
                    />
                  </span>
                </summary>
                <p className="mb-0 mt-4 pl-12 text-[14px] leading-[1.8] text-[#bdc6d6]">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="service-enquiry"
        className="scroll-mt-28 px-5 py-14 sm:px-8 md:py-20"
        data-reveal
      >
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">START A PROJECT</span>
            <h2 className="mb-0 mt-4 text-[clamp(38px,5vw,62px)] leading-[1.05] tracking-[-0.06em]">
              {service.finalCta?.heading ?? "Tell us what you need."}
            </h2>
            <p className="mb-0 mt-5 max-w-[500px] text-[15px] leading-[1.85] text-muted">
              {service.finalCta?.description ??
                "Share a little about the goal, current challenge, or idea. The selected service is included in the enquiry."}
            </p>
            <div className="mt-7 flex items-center gap-3 text-[13px] text-[#d5e8ff]">
              <Layers3 aria-hidden="true" className="text-[#53d7ff]" size={18} />
              {service.name}
            </div>
          </div>
          <div className="border border-white/10 bg-[#0b0c19]/90 p-5 sm:p-7">
            <ContactForm compact defaultService={service.name} />
          </div>
        </div>
      </section>
    </main>
  );
}
