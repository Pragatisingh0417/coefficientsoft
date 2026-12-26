import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageTemplate from "../../components/services/ServicePageTemplate";
import { allServices, getServiceBySlug } from "../../data/service-config";
import { createPageMetadata } from "../../data/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({
      title: "Service not found | CoefficientSoft",
      description: "The requested CoefficientSoft service page could not be found.",
      path: "/services",
    });
  }

  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.heroImage ?? "/images/hero/services-systems.svg",
    imageAlt: service.heroImageAlt ?? `${service.name} service illustration`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return <ServicePageTemplate service={service} />;
}
