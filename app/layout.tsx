
import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Mail, MapPin, Phone } from "lucide-react";
import FloatingContactButtons from "./components/layout/FloatingContactButtons";
import Navbar from "./components/layout/Navbar";
import RouteExperience from "./components/layout/RouteExperience";
import ScrollReveals from "./components/layout/ScrollReveals";
import { createPageMetadata } from "./data/seo";
import { serviceCategories } from "./data/service-config";
import { siteConfig, socialLinks } from "./data/site-config";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const homeTitle = "CoefficientSoft | Engineering Ideas into Reality";
const homeDescription =
  "CoefficientSoft builds digital products, software, websites, and growth-driven creative strategies to help businesses move forward.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...createPageMetadata({
    title: homeTitle,
    description: homeDescription,
    path: "/",
  }),
  verification: {
    google: "-Cb9Mcxs6_1YQExG-9uMPvlrsII4PurcVIysQ8yqEs0",
  },
  openGraph: {
    title: homeTitle,
    description:
      "Turning ambitious ideas into impactful digital products and sustainable business growth. From strategy to execution, we build solutions that help businesses move forward with confidence.",
    url: "/",
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${roboto.variable}`}>
      <body>
        <div className="relative isolate min-h-screen">
          <RouteExperience />
          <div className="relative z-10">
          <Navbar />
          <ScrollReveals />
          {children}
          <FloatingContactButtons />
          <footer className="site-footer relative isolate overflow-hidden border-t border-white/10 bg-[#070812] text-[#b0b7ca]">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_10%,rgba(8,127,255,0.14),transparent_35%),radial-gradient(ellipse_at_88%_20%,rgba(255,40,185,0.09),transparent_34%)]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-10 z-0 w-56 opacity-[0.04] [filter:brightness(0)_invert(1)] sm:w-72 lg:bottom-20 lg:right-[4%] lg:top-auto lg:w-[min(38vw,456px)] lg:opacity-[0.11]"
            >
              <Image
                alt=""
                height={249}
                src="/images/brand/coefficientsoft-logo.png"
                width={1704}
              />
            </div>
            <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-2 gap-x-7 gap-y-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr] lg:gap-10">
              <div className="col-span-2 lg:col-span-1">
                <Link
                  className="mb-1 inline-flex items-center transition-opacity hover:opacity-90"
                  href="/"
                  aria-label="CoefficientSoft home"
                >
                  <Image
                    alt=""
                    className="h-auto w-[190px] sm:w-[210px]"
                    height={249}
                    src="/images/brand/coefficientsoft-logo.png"
                    width={1704}
                  />
                </Link>
                <p className="mt-4 max-w-[310px] text-[15px] leading-[1.8] text-muted">
                  Turning ambitious ideas into impactful digital products and sustainable business growth.

From strategy to execution, we build solutions that help businesses move forward with confidence.
                </p>
              </div>
              {[
                {
                  heading: "SERVICES",
                  links: [
                    ...serviceCategories.map(({ name, id }) => [
                      name,
                      `/services#${id}`,
                    ] as [string, string]),
                    ["Technology Overview", "/technology"],
                    ["Growth Overview", "/growth"],
                    ["View All Services", "/services"],
                  ],
                },
                {
                  heading: "COMPANY",
                  links: [
                    ["Home", "/"],
                    ["Portfolio", "/portfolio"],
                    ["About", "/about"],
                    ["Services", "/services"],
                    ["Careers", "/careers"],
                    ["Contact", "/contact"],
                    ["Privacy Policy", "/privacy-policy"],
                    ["Terms & Conditions", "/terms-and-conditions"],
                  ],
                },
              ].map(({ heading, links }) => (
                <div className="col-span-1" key={heading}>
                  <h2 className="mb-5 text-[11px] font-bold tracking-[0.16em] text-[#53d7ff]">
                    {heading}
                  </h2>
                  <ul className="flex flex-col items-start gap-3">
                    {links.map(([label, href]) => (
                      <li key={href}>
                        <Link
                          className="text-[14px] leading-snug text-[#c4ccd8] transition-colors hover:text-[#53d7ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                          href={href}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="col-span-1">
                <h2 className="mb-5 text-[11px] font-bold tracking-[0.16em] text-[#53d7ff]">
                  CONTACT
                </h2>
                <address className="flex flex-col items-start gap-3 text-[14px] leading-snug not-italic">
                  {siteConfig.contactEmail && (
                    <a
                      className="flex items-start gap-2.5 text-[#c4ccd8] transition-colors hover:text-[#53d7ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                      href={`mailto:${siteConfig.contactEmail}`}
                    >
                      <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#53d7ff]" />
                      <span>{siteConfig.contactEmail}</span>
                    </a>
                  )}
                  {siteConfig.phone && (
                    <a
                      className="flex items-start gap-2.5 text-[#c4ccd8] transition-colors hover:text-[#53d7ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                      href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                    >
                      <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#53d7ff]" />
                      <span>{siteConfig.phone}</span>
                    </a>
                  )}
                  <div className="flex items-start gap-2.5 text-[#c4ccd8]">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#53d7ff]" />
                    <span className="max-w-[220px]">
                      D199 Vibhuti Khand, Lucknow, Uttar Pradesh 226010
                    </span>
                  </div>
                </address>
              </div>
            </div>
            <div className="relative z-10 mx-auto flex min-h-14 w-full max-w-[1320px] flex-col justify-center gap-2 border-t border-white/10 px-5 text-[11px] text-[#788292] sm:px-8 md:flex-row md:items-center md:justify-between">
              <span>© CoefficientSoft</span>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {socialLinks.map(({ name, label }) => {
                  const href = siteConfig.social[name];
                  return href ? (
                    <a
                      className="hover:text-white"
                      href={href}
                      key={name}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {label}
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </footer>
          </div>
        </div>
      </body>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-K4LTMWFF"
        strategy="afterInteractive"
      />
      <Script id="google-tag-manager-data-layer" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </html>
  );
}
