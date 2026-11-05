import DivisionCards from "./DivisionCards";

export default function DivisionLanding() {
  return (
    <section
      aria-labelledby="division-landing-title"
      className="mx-auto w-full max-w-[1320px] px-5 py-12 sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-[1120px] rounded-xl border border-white/15 p-4 sm:p-6">
        <h2
          className="mb-3 text-[19px] font-semibold tracking-[-0.035em]"
          id="division-landing-title"
        >
          What can we help you build?
        </h2>
        <DivisionCards />
      </div>
      <p className="mx-auto mb-0 mt-4 max-w-[1120px] text-[14px] leading-[1.8] text-[#d0d0d0]">
        We&apos;re bringing Growth and Creative together as one marketing
        division to start, with room to separate them as the team grows.
      </p>
    </section>
  );
}