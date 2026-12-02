import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AssetFrame from "../../components/layout/AssetFrame";
import { createPageMetadata } from "../../data/seo";
import { projects } from "../../data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found | CoefficientSoft" };

  return createPageMetadata({
    title: `${project.title} | CoefficientSoft`,
    description: project.description,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const images = [project.thumbnail, ...project.gallery];

  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 py-14 sm:px-8 md:py-24">
      <Link
        className="mb-8 inline-flex min-h-10 items-center text-[13px] text-[#bfe7ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        href="/portfolio"
      >
        <span aria-hidden="true" className="mr-2">←</span> All projects
      </Link>
      <div className="mb-8 max-w-[800px]">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="border border-[#53d7ff]/30 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9bdcff]">
            {project.projectType}
          </span>
          <span className="text-[12px] text-[#aeb8ca]">{project.category}</span>
        </div>
        <h1 className="mb-4 text-[clamp(38px,6vw,68px)] leading-[1.02] tracking-[-0.06em]">
          {project.title}
        </h1>
        <p className="mb-0 max-w-[700px] text-[16px] leading-[1.8] text-[#c2c9d7]">
          {project.description}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((image, index) => (
          <AssetFrame
            asset={image}
            className={`${
              index === 0 ? "aspect-[16/9] sm:col-span-2" : "aspect-[16/10]"
            } border border-white/10 bg-[#101020]`}
            key={`${image.filename}-${index}`}
            sizes="(max-width: 640px) 100vw, 70vw"
            fallback={
              <div className="absolute inset-0 grid place-items-center bg-[#101020] text-[12px] text-[#b0b7ca]">
                Demonstration artwork
              </div>
            }
          />
        ))}
      </div>
      <section className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1fr_2fr]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#53d7ff]">
            PROJECT TYPE
          </span>
          <p className="mb-0 mt-2 text-[14px] text-white">{project.category}</p>
          <span className="mt-6 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#53d7ff]">
            INDUSTRY
          </span>
          <p className="mb-0 mt-2 text-[14px] text-white">{project.industry}</p>
        </div>
        <div>
          <h2 className="mb-3 text-[24px] font-semibold">About this entry</h2>
          <p className="mb-4 text-[14px] leading-[1.8] text-muted">
            This is a demonstration concept created to illustrate a type of
            work CoefficientSoft can discuss. It is not attributed to a client
            and does not claim a delivered project or measured business result.
          </p>
          {project.technologies.length > 0 && (
            <p className="mb-0 text-[13px] text-[#d5e8ff]">
              Technologies: {project.technologies.join(", ")}
            </p>
          )}
        </div>
      </section>
      <div className="mt-10">
        <div className="flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-12 items-center border border-[#53d7ff]/35 bg-[#087fff] px-5 text-[14px] font-semibold text-white transition hover:bg-[#2690ff]"
            href="/contact"
          >
            Discuss a project
          </Link>
          {project.liveUrl && (
            <a
              className="inline-flex min-h-12 items-center border border-white/15 px-5 text-[14px] font-semibold text-white transition hover:border-white/35"
              href={project.liveUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              View live project
            </a>
          )}
        </div>
      </div>
    </main>
  );
}