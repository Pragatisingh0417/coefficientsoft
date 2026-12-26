"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Code2,
  Globe2,
  MapPin,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  hackathonMenuItems,
  locationGroups,
  primaryNavigation,
  type NavDropdownId,
} from "../../data/navigation";
import { siteConfig, socialLinks } from "../../data/site-config";
import {
  DesktopServicesMegaMenu as ServicesMegaMenu,
  MobileServicesMenu,
} from "./ServicesMegaMenu";

const desktopLink =
  "relative text-[16px] text-[#c3c9d9] transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#53d7ff] after:to-[#ff28b9] after:transition-[width] hover:text-white hover:after:w-full";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-[#53d7ff]/35 bg-[#087fff] px-5 text-[14px] font-semibold text-white shadow-[0_8px_30px_rgba(8,127,255,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#2690ff]";

const configuredSocialLinks = socialLinks.flatMap(({ label, name }) => {
  const href = siteConfig.social[name];
  return href ? [{ label, name, href }] : [];
});

function isLinkActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<NavDropdownId | null>(null);
  const [openMobileMenu, setOpenMobileMenu] =
    useState<NavDropdownId | null>(null);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinnedMenu = useRef<NavDropdownId | null>(null);
  const showContactBar =
    !!siteConfig.contactEmail || !!siteConfig.phone || configuredSocialLinks.length > 0;

  useLayoutEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      pinnedMenu.current = null;
      setOpen(false);
      setOpenMenu(null);
      setOpenMobileMenu(null);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      if (menuCloseTimer.current) {
        clearTimeout(menuCloseTimer.current);
        menuCloseTimer.current = null;
      }
    };
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        pinnedMenu.current = null;
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        pinnedMenu.current = null;
        setOpenMenu(null);
        setOpen(false);
        setOpenMobileMenu(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      if (menuCloseTimer.current) {
        clearTimeout(menuCloseTimer.current);
        menuCloseTimer.current = null;
      }
    };
  }, []);

  function closeMenus() {
    pinnedMenu.current = null;
    if (menuCloseTimer.current) {
      clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }
    setOpen(false);
    setOpenMenu(null);
    setOpenMobileMenu(null);
  }

  function toggleDesktopMenu(id: NavDropdownId) {
    if (menuCloseTimer.current) {
      clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }

    if (pinnedMenu.current === id) {
      pinnedMenu.current = null;
      setOpenMenu(null);
      return;
    }

    pinnedMenu.current = id;
    setOpenMenu(id);
  }

  function openDesktopMenu(id: NavDropdownId) {
    if (menuCloseTimer.current) {
      clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }
    if (pinnedMenu.current !== id) {
      pinnedMenu.current = null;
    }
    setOpenMenu(id);
  }

  function scheduleDesktopMenuClose(id: NavDropdownId) {
    if (menuCloseTimer.current) {
      clearTimeout(menuCloseTimer.current);
    }
    menuCloseTimer.current = setTimeout(() => {
      if (pinnedMenu.current !== id) {
        setOpenMenu(null);
      }
      menuCloseTimer.current = null;
    }, 160);
  }

  function toggleMobileMenu(id: NavDropdownId) {
    setOpenMobileMenu((current) => (current === id ? null : id));
  }

  const servicesActive =
    pathname.startsWith("/services") ||
    pathname.startsWith("/technology") ||
    pathname.startsWith("/growth");

  return (
    <>
      {showContactBar && (
        <div className="border-b border-white/10 bg-[#087fff] text-white">
          <div className="mx-auto flex min-h-10 w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              {siteConfig.contactEmail && (
                <a
                  className="inline-flex min-h-10 items-center gap-2 text-[12px] font-medium transition hover:text-[#8bdcff] sm:text-[13px]"
                  href={`mailto:${siteConfig.contactEmail}`}
                >
                  <Mail size={15} aria-hidden="true" />
                  {siteConfig.contactEmail}
                </a>
              )}
              {siteConfig.phone && (
                <a
                  className="inline-flex min-h-10 items-center gap-2 text-[12px] font-medium transition hover:text-[#8bdcff] sm:text-[13px]"
                  href={`tel:${siteConfig.phone}`}
                >
                  <Phone size={15} aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              )}
            </div>
            <div
              aria-label="Social profiles"
              className="flex items-center gap-2 sm:gap-2.5"
              role="group"
            >
            {configuredSocialLinks.map(({ label, name, href }) => (
              <a
                aria-label={`${label} profile`}
                className="grid size-7 place-items-center rounded-full bg-white text-[#15171c] sm:size-8"
                href={href}
                key={name}
                rel="noopener noreferrer"
                target="_blank"
                title={`${label} profile`}
              >
                <svg
                  aria-hidden="true"
                  className="size-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  {name === "instagram" ? (
                    <>
                      <rect
                        x="3.5"
                        y="3.5"
                        width="17"
                        height="17"
                        rx="5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle cx="17.6" cy="6.7" r="1.2" />
                    </>
                  ) : name === "facebook" ? (
                    <path d="M13.5 21v-8h2.8l.4-3h-3.2V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
                  ) : (
                    <path d="M5.2 8.3H2V21h3.2V8.3ZM3.6 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM21.9 13.7c0-3.8-2-5.6-4.7-5.6-2.2 0-3.2 1.2-3.7 2V8.3h-3.2V21h3.2v-6.3c0-1.7.3-3.4 2.5-3.4s2.2 2 2.2 3.5V21h3.2l.5-7.3Z" />
                  )}
                </svg>
              </a>
            ))}
            </div>
          </div>
        </div>
      )}
      <header
        className="sticky top-0 z-50 border-b border-white/[0.09] bg-[#070812]/90 backdrop-blur-xl"
        ref={headerRef}
      >
        <nav
          className="mx-auto flex min-h-[82px] w-full max-w-[1320px] items-center justify-between gap-5 px-5 sm:px-8"
          aria-label="Main navigation"
        >
          <Link
            className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
            href="/"
            aria-label="CoefficientSoft home"
          >
            <Image
              alt=""
              className="h-auto w-[190px] sm:w-[210px]"
              height={249}
              priority
              src="/images/brand/coefficientsoft-logo.png"
              width={1704}
            />
          </Link>

          <div className="hidden items-center gap-7 xl:flex">
            {primaryNavigation.map((item) => {
              if (item.kind === "link") {
                const active = isLinkActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${desktopLink} ${active ? "text-white after:w-full" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                );
              }

              if (item.kind === "coming-soon") {
                return (
                  <span
                    aria-disabled="true"
                    className="cursor-not-allowed text-[16px] text-[#697284]"
                    key={item.label}
                  >
                    {item.label}
                  </span>
                );
              }

              const active = item.id === "services" && servicesActive;
              return (
                <div
                  className="relative"
                  key={item.id}
                  onMouseEnter={() => openDesktopMenu(item.id)}
                  onMouseLeave={() => scheduleDesktopMenuClose(item.id)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                      setOpenMenu(null);
                    }
                  }}
                >
                  <button
                    aria-controls={`${item.id}-desktop-menu`}
                    aria-expanded={openMenu === item.id}
                    aria-haspopup="true"
                    className={`${desktopLink} inline-flex items-center gap-1.5 border-0 bg-transparent p-0 ${active ? "text-white after:w-full" : ""}`}
                    onClick={() => toggleDesktopMenu(item.id)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        setOpenMenu(item.id);
                      }
                    }}
                    type="button"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-3.5 transition-transform ${openMenu === item.id ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openMenu === item.id && (
                    <>
                      {item.id === "services" ? (
                        <ServicesMegaMenu
                          id={`${item.id}-desktop-menu`}
                          onNavigate={closeMenus}
                        />
                      ) : item.id === "hackathons" ? (
                        <HackathonsMenu
                          id={`${item.id}-desktop-menu`}
                          onNavigate={closeMenus}
                        />
                      ) : (
                        <LocationsMenu id={`${item.id}-desktop-menu`} />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <Link
            className={`${primaryButton} hidden xl:inline-flex`}
            href="/contact"
            onClick={closeMenus}
          >
            Start a Project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          <button
            className="grid size-11 place-items-center rounded-lg border border-white/10 bg-[#101020] text-white transition hover:border-[#53d7ff]/50 xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {open && (
          <div
            id="mobile-navigation"
            className="flex flex-col border-t border-white/10 bg-[#0b0c1a] px-5 pb-5 pt-2 xl:hidden"
          >
            {primaryNavigation.map((item) => {
              if (item.kind === "link") {
                const active = isLinkActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className={`border-b border-white/10 py-4 text-[17px] text-[#b6bdc9] transition hover:text-[#53d7ff] ${active ? "text-white" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              }

              if (item.kind === "coming-soon") {
                return (
                  <span
                    aria-disabled="true"
                    className="flex min-h-14 items-center justify-between border-b border-white/10 py-4 text-[17px] text-[#697284]"
                    key={item.label}
                  >
                    {item.label}
                    <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.12em]">
                      Soon
                    </span>
                  </span>
                );
              }

              const expanded = openMobileMenu === item.id;
              return (
                <div className="border-b border-white/10" key={item.id}>
                  <button
                    aria-controls={`${item.id}-mobile-menu`}
                    aria-expanded={expanded}
                    className="flex min-h-14 w-full items-center justify-between py-4 text-left text-[17px] text-[#b6bdc9] transition hover:text-[#53d7ff]"
                    onClick={() => toggleMobileMenu(item.id)}
                    type="button"
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    aria-hidden={!expanded}
                    className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    id={`${item.id}-mobile-menu`}
                    inert={!expanded}
                  >
                    <div className="min-h-0">
                      {item.id === "services" ? (
                        <MobileServicesMenu onNavigate={closeMenus} />
                      ) : item.id === "hackathons" ? (
                        <MobileHackathonsMenu onNavigate={closeMenus} />
                      ) : (
                        <MobileLocationsMenu />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <Link
              className={`${primaryButton} mt-4`}
              href="/contact"
              onClick={closeMenus}
            >
              Start a Project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </header>
    </>
  );
}

function HackathonsMenu({
  id,
  onNavigate,
}: {
  id: string;
  onNavigate: () => void;
}) {
  return (
    <div
      className="nav-dropdown-enter absolute left-1/2 top-[calc(100%+12px)] w-[380px] -translate-x-1/2 overflow-hidden rounded-xl border border-[#292D40] bg-[#10111E] shadow-[0_18px_64px_rgba(0,0,0,0.48)]"
      id={id}
    >
      <div className="relative overflow-hidden border-b border-[#292D40] bg-[linear-gradient(120deg,rgba(8,127,255,0.16),rgba(181,108,255,0.13),rgba(16,17,30,0.2))] px-5 py-4">
        <div aria-hidden="true" className="absolute -right-2 top-1/2 -translate-y-1/2 text-[#53d7ff]/15">
          <Code2 size={74} strokeWidth={1} />
        </div>
        <p className="relative mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#89dfff]">
          A CoefficientSoft initiative
        </p>
        <h2 className="nav-dropdown-heading relative mb-1 text-[#f5f7fb]">
          Code. Compete. Grow.
        </h2>
        <p className="nav-dropdown-description relative mb-0 max-w-[270px] text-[#aeb8cb]">
          Your journey from learning to real-world opportunities.
        </p>
      </div>
      <div className="p-3">
        {hackathonMenuItems.map((item) => {
          const ItemIcon = item.icon;
          const content = (
            <>
              <span className="grid size-9 shrink-0 place-items-center rounded-md border border-[#53d7ff]/15 bg-[#087fff]/10 text-[#53d7ff]">
                <ItemIcon aria-hidden="true" size={18} strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="nav-dropdown-item block text-[#e1e6ef]">
                  {item.label}
                </span>
                <span className="nav-dropdown-description block text-[#8992a7]">
                  {item.description}
                </span>
              </span>
              {item.href ? (
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#53d7ff]"
                />
              ) : (
                <span className="rounded-full border border-white/10 px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-[#8992a7]">
                  Soon
                </span>
              )}
            </>
          );

          return item.href ? (
            <Link
              className="group flex min-h-[64px] items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-[#087fff]/10"
              href={item.href}
              key={item.label}
              onClick={onNavigate}
            >
              {content}
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="flex min-h-[64px] items-center gap-3 rounded-lg px-3 py-2"
              key={item.label}
            >
              {content}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function LocationsMenu({ id }: { id: string }) {
  return (
    <div
      className="nav-dropdown-enter absolute left-1/2 top-[calc(100%+12px)] w-[440px] max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-xl border border-[#292D40] bg-[#10111E] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.48)]"
      id={id}
    >
      <div className="mb-4 flex items-center gap-2 text-[#53d7ff]">
        <Globe2 aria-hidden="true" size={16} strokeWidth={1.7} />
        <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
          Global Reach
        </span>
      </div>
      {locationGroups.map(({ country, flag, description, cities }) => (
        <section key={country}>
          <div className="mb-1 flex items-center gap-2.5">
            <span aria-hidden="true" className="text-[20px] leading-none">
              {flag}
            </span>
            <h2 className="nav-dropdown-heading mb-0 normal-case tracking-normal text-[#f5f7fb]">
              {country}
            </h2>
          </div>
          <p className="nav-dropdown-description mb-4 text-[#8992a7]">
            {description}
          </p>
          <div className="mb-4 border-t border-[#292D40]" />
          <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
            {cities.map(({ name, state }) => (
              <li
                className="group flex min-h-[58px] items-center gap-2.5 rounded-lg border border-white/[0.06] bg-[#0B0C18] px-3 py-2 transition hover:border-[#087fff]/30 hover:bg-[#087fff]/10"
                key={name}
              >
                <MapPin
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#53d7ff]"
                  strokeWidth={1.7}
                />
                <span className="min-w-0 flex-1">
                  <span className="nav-dropdown-item block text-[#e1e6ef]">
                    {name}
                  </span>
                  <span className="nav-dropdown-description block text-[#8992a7]">
                    {state}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#697284] transition group-hover:text-[#53d7ff]"
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="mt-4 border-t border-[#292D40] pt-4">
        <span
          aria-disabled="true"
          className="flex min-h-10 items-center justify-between rounded-md px-2 text-[13px] font-semibold text-[#697284]"
        >
          Explore All Locations
          <span className="text-[9px] uppercase tracking-[0.12em]">Soon</span>
        </span>
      </div>
    </div>
  );
}

function MobileHackathonsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="pb-4">
      <div className="mb-3 rounded-lg border border-[#292D40] bg-[linear-gradient(120deg,rgba(8,127,255,0.14),rgba(181,108,255,0.12))] p-3">
        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#89dfff]">
          A CoefficientSoft initiative
        </p>
        <h2 className="nav-dropdown-heading mb-1 text-[#f5f7fb]">
          Code. Compete. Grow.
        </h2>
        <p className="nav-dropdown-description mb-0 text-[#aeb8cb]">
          Your journey from learning to real-world opportunities.
        </p>
      </div>
      {hackathonMenuItems.map((item) => {
        const ItemIcon = item.icon;
        const content = (
          <>
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-[#53d7ff]/15 bg-[#087fff]/10 text-[#53d7ff]">
              <ItemIcon aria-hidden="true" size={18} strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className="nav-dropdown-item block text-[#e1e6ef]">
                {item.label}
              </span>
              <span className="nav-dropdown-description block text-[#8992a7]">
                {item.description}
              </span>
            </span>
          </>
        );

        return item.href ? (
          <Link
            className="flex min-h-[58px] items-center gap-3 rounded-md px-2 text-[#b6bdc9]"
            href={item.href}
            key={item.label}
            onClick={onNavigate}
          >
            {content}
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="flex min-h-[58px] items-center gap-3 rounded-md px-2"
            key={item.label}
          >
            {content}
            <span className="ml-auto text-[9px] uppercase tracking-[0.12em] text-[#8992a7]">
              Soon
            </span>
          </span>
        );
      })}
    </div>
  );
}

function MobileLocationsMenu() {
  return (
    <div className="pb-5">
      <div className="mb-4 flex items-center gap-2 text-[#53d7ff]">
        <Globe2 aria-hidden="true" size={16} strokeWidth={1.7} />
        <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
          Global Reach
        </span>
      </div>
      {locationGroups.map(({ country, flag, description, cities }) => (
        <section key={country}>
          <div className="mb-1 flex items-center gap-2.5">
            <span aria-hidden="true" className="text-[20px] leading-none">
              {flag}
            </span>
            <h2 className="nav-dropdown-heading mb-0 normal-case tracking-normal text-[#f5f7fb]">
              {country}
            </h2>
          </div>
          <p className="nav-dropdown-description mb-3 text-[#8992a7]">
            {description}
          </p>
          <div className="mb-3 border-t border-[#292D40]" />
          <div className="grid grid-cols-2 gap-2">
            {cities.map(({ name, state }) => (
              <div
                className="group flex min-h-[58px] items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0B0C18] px-3 py-2 transition hover:border-[#087fff]/30 hover:bg-[#087fff]/10"
                key={name}
              >
                <MapPin
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#53d7ff]"
                  strokeWidth={1.7}
                />
                <span className="min-w-0 flex-1">
                  <span className="nav-dropdown-item block text-[#e1e6ef]">
                    {name}
                  </span>
                  <span className="nav-dropdown-description block text-[#8992a7]">
                    {state}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#697284] transition group-hover:text-[#53d7ff]"
                />
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="mt-4 border-t border-[#292D40] pt-4">
        <span
          aria-disabled="true"
          className="flex min-h-10 items-center justify-between text-[13px] font-semibold text-[#697284]"
        >
          Explore All Locations
          <span className="text-[9px] uppercase tracking-[0.12em]">Soon</span>
        </span>
      </div>
    </div>
  );
}
