"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  serviceCategories,
  type ServiceCategoryId,
} from "../../data/service-config";
import ServiceIcon from "../services/ServiceIcon";

type ServicesMenuProps = {
  onNavigate: () => void;
};

export function DesktopServicesMegaMenu({
  id,
  onNavigate,
}: ServicesMenuProps & { id: string }) {
  const [selectedCategory, setSelectedCategory] = useState(
    serviceCategories[0].id
  );
  const category = serviceCategories.find(
    ({ id: categoryId }) => categoryId === selectedCategory
  )!;

  return (
    <div
      className="nav-dropdown-enter absolute left-1/2 top-[calc(100%+12px)] w-[min(880px,calc(100vw-2rem))] max-h-[calc(100vh-130px)] -translate-x-1/2 overflow-y-auto rounded-xl border border-[#292D40] bg-[#10111E] shadow-[0_18px_64px_rgba(0,0,0,0.48)]"
      id={id}
    >
      <div className="grid min-h-[390px] grid-cols-[210px_1fr]">
        <aside className="border-r border-[#292D40] bg-[#0b0c18]/80 p-3">
          <p className="px-3 pb-3 pt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#8992a7]">
            Service categories
          </p>
          <div className="flex flex-col gap-1">
            {serviceCategories.map(({ id: categoryId, name, icon: Icon }) => {
              const selected = selectedCategory === categoryId;
              return (
                <button
                  aria-controls={`${id}-${categoryId}`}
                  aria-pressed={selected}
                  className={`flex min-h-[62px] items-center gap-3 rounded-lg px-3 text-left transition ${selected ? "bg-[#087fff]/15 text-white" : "text-[#b9c2d1] hover:bg-white/[0.04] hover:text-white"}`}
                  key={categoryId}
                  onClick={() => setSelectedCategory(categoryId)}
                  onFocus={() => setSelectedCategory(categoryId)}
                  onMouseEnter={() => setSelectedCategory(categoryId)}
                  type="button"
                >
                  <span className={`grid size-8 shrink-0 place-items-center rounded-md border ${selected ? "border-[#53d7ff]/35 bg-[#087fff]/15 text-[#53d7ff]" : "border-white/10 text-[#8992a7]"}`}>
                    <Icon aria-hidden="true" size={16} strokeWidth={1.7} />
                  </span>
                  <span className="text-[12px] font-semibold leading-[1.35]">{name}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section
          aria-labelledby={`${id}-category-title`}
          className="p-5"
          id={`${id}-${category.id}`}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="nav-dropdown-heading mb-1 text-[#f5f7fb]" id={`${id}-category-title`}>
                {category.name}
              </h2>
              <p className="nav-dropdown-description mb-0 text-[#8992a7]">
                {category.description}
              </p>
            </div>
            <Link
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md px-3 text-[12px] font-semibold text-[#d8efff] transition hover:bg-[#087fff]/10 hover:text-[#53d7ff]"
              href="/services"
              onClick={onNavigate}
            >
              View All <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {category.services.map((service) => (
              <Link
                className="group flex min-h-[64px] items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 transition hover:border-[#53d7ff]/20 hover:bg-[#087fff]/10"
                href={`/services/${service.slug}`}
                key={service.slug}
                onClick={onNavigate}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-md border border-[#53d7ff]/15 bg-[#087fff]/10 text-[#53d7ff]">
                  <ServiceIcon
                    brandAsset={service.brandAsset}
                    colorful
                    icon={service.icon}
                    label={service.name}
                    size={19}
                  />
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium leading-[1.35] text-[#d5dbea] transition group-hover:text-white">
                  {service.name}
                </span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-[#667186] transition group-hover:text-[#53d7ff]" />
              </Link>
            ))}
          </div>
        </section>
      </div>
      <div className="flex items-center justify-between gap-5 border-t border-[#292D40] px-5 py-4">
        <div>
          <p className="nav-dropdown-description mb-1 text-[#d5dbea]">Not sure what you need?</p>
          <p className="nav-dropdown-description mb-0 text-[#8992a7]">Start with a practical project conversation.</p>
        </div>
        <Link
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md bg-[#087fff] px-4 text-[12px] font-semibold text-white transition hover:bg-[#2690ff]"
          href="/contact"
          onClick={onNavigate}
        >
          Start a Project <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function MobileServicesMenu({ onNavigate }: ServicesMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<
    ServiceCategoryId | null
  >(
    serviceCategories[0].id
  );

  return (
    <div className="pb-5">
      {serviceCategories.map(({ id, name, description, icon: Icon, services }) => {
        const expanded = expandedCategory === id;
        return (
          <section className="border-b border-[#292D40]" key={id}>
            <button
              aria-controls={`mobile-services-${id}`}
              aria-expanded={expanded}
              className="flex min-h-14 w-full items-center gap-3 py-3 text-left"
              onClick={() =>
                setExpandedCategory((current) => (current === id ? null : id))
              }
              type="button"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md border border-[#53d7ff]/20 bg-[#087fff]/10 text-[#53d7ff]">
                <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold text-[#dce3ee]">{name}</span>
                <span className="mt-0.5 block text-[11px] leading-[1.4] text-[#8992a7]">{description}</span>
              </span>
              <ChevronDown aria-hidden="true" className={`size-4 shrink-0 transition ${expanded ? "rotate-180" : ""}`} />
            </button>
            <div
              aria-hidden={!expanded}
              className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              id={`mobile-services-${id}`}
              inert={!expanded}
            >
              <div className="min-h-0">
                <div className="grid grid-cols-1 gap-1 pb-4 sm:grid-cols-2">
                  {services.map((service) => (
                    <Link
                      className="flex min-h-11 items-center gap-3 rounded-md px-2 text-[12px] text-[#b6bdc9] transition hover:bg-[#087fff]/10 hover:text-white"
                      href={`/services/${service.slug}`}
                      key={service.slug}
                      onClick={onNavigate}
                    >
                      <span className="grid size-7 shrink-0 place-items-center text-[#53d7ff]">
                        <ServiceIcon
                          brandAsset={service.brandAsset}
                          colorful
                          icon={service.icon}
                          label={service.name}
                          size={16}
                        />
                      </span>
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          className="inline-flex min-h-10 items-center gap-2 text-[12px] font-semibold text-[#d8efff]"
          href="/services"
          onClick={onNavigate}
        >
          View All Services <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
        <Link
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#087fff] px-4 text-[12px] font-semibold text-white"
          href="/contact"
          onClick={onNavigate}
        >
          Start a Project <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
