import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-[#101020] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_42%,rgba(8,127,255,0.18),transparent_38%),radial-gradient(ellipse_at_90%_85%,rgba(255,40,185,0.12),transparent_38%),linear-gradient(110deg,#101020,#0a0b18)]" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-10 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="md:sticky md:top-28">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#53d7ff]">HAVE AN IDEA?</span>
          <h2 className="mb-0 mt-5 text-[clamp(38px,5vw,62px)] leading-[1.04] tracking-[-0.06em]" id="contact-title">
            Get a quote.
            <br />
            <span className="bg-gradient-to-r from-[#53d7ff] via-[#087fff] to-[#ff28b9] bg-clip-text text-transparent">
              Start with the basics.
            </span>
          </h2>
          <p className="mb-7 mt-5 max-w-[470px] text-[15px] leading-[1.85] text-muted">
            Tell us what kind of help you need. A short note is enough to start
            a practical conversation about your project.
          </p>
          <Link
            className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#d5e8ff] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
            href="/contact"
          >
            Prefer to share a full brief? Contact us <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="border border-white/10 bg-[#0b0c19]/90 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-6">
          <div className="mb-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#53d7ff]">QUICK PROJECT ENQUIRY</span>
            <p className="mb-0 mt-2 text-[13px] leading-[1.7] text-muted">
              Choose a service and tell us a little about what you have in mind.
            </p>
          </div>
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}
