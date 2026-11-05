"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUp,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { serviceOptions } from "../../data/division-services";
import { siteConfig } from "../../data/site-config";

const buttonBase =
  "grid size-[60px] place-items-center rounded-full text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:size-[68px]";

const callbackSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  service: z.string().trim().min(1, "Please choose a service."),
});

type CallbackValues = z.infer<typeof callbackSchema>;
type Feedback = { tone: "success" | "error"; message: string };

export default function FloatingContactButtons() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CallbackValues>({
    resolver: zodResolver(callbackSchema),
    defaultValues: { phone: "", service: "Not sure yet" },
  });

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 480);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    drawerRef.current?.querySelector("input")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const submitCallback = async (values: CallbackValues) => {
    setFeedback(null);

    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          requestType: "callback",
          projectDescription:
            "I would like to request a call back to discuss this service.",
        }),
      });
    } catch {
      setFeedback({
        tone: "error",
        message: "We could not reach the contact service. Please try again later.",
      });
      return;
    }

    let payload: { message?: string; errors?: Record<string, string[]> };
    try {
      payload = await response.json();
    } catch {
      setFeedback({
        tone: "error",
        message: "The contact service returned an unreadable response. Please try again later.",
      });
      return;
    }

    if (!response.ok) {
      const firstError = Object.values(payload.errors ?? {})[0]?.[0];
      setFeedback({
        tone: "error",
        message:
          firstError ??
          payload.message ??
          "Your call-back request could not be sent. Please try again.",
      });
      return;
    }

    setFeedback({
      tone: "success",
      message: payload.message ?? "Your call-back request was sent successfully.",
    });
    reset({ name: "", email: "", phone: "", service: "Not sure yet" });
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setFeedback(null);
  };

  return (
    <>
      {(siteConfig.whatsapp || siteConfig.phone) && (
        <aside
          aria-label="Quick contact"
          className="fixed bottom-5 right-20 z-[60] flex flex-row items-center gap-2 sm:bottom-8 sm:right-8 sm:flex-col sm:gap-5"
        >
          {siteConfig.whatsapp && (
            <a
              aria-label="Chat on WhatsApp"
              className={`${buttonBase} bg-[#00c853] hover:bg-[#00b84c]`}
              href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon />
            </a>
          )}
          {siteConfig.phone && (
            <a
              aria-label={`Call ${siteConfig.phone}`}
              className={`${buttonBase} bg-[#2f80ff] hover:bg-[#2172f3]`}
              href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
            >
              <Phone aria-hidden="true" className="size-7 fill-current" />
            </a>
          )}
        </aside>
      )}

      <button
        aria-label="Open request a call back form"
        aria-controls="callback-drawer"
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-[60] flex size-12 items-center justify-center rounded-full border border-[#53d7ff]/35 bg-[#087fff] text-sm font-semibold text-white shadow-[0_8px_30px_rgba(8,127,255,0.28)] transition hover:bg-[#2690ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-auto sm:right-0 sm:top-1/2 sm:size-auto sm:-translate-y-1/2 sm:rotate-180 sm:gap-2 sm:rounded-l-lg sm:rounded-r-none sm:px-3 sm:py-5 sm:[writing-mode:vertical-rl]"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <Phone size={20} aria-hidden="true" className="sm:size-[17px]" />
        <span className="hidden sm:inline">Request a Call Back</span>
      </button>

      {showBackToTop && (
        <button
          aria-label="Back to top"
          className="fixed bottom-[5.25rem] right-5 z-[60] grid size-11 place-items-center rounded-full border border-white/15 bg-[#101020] text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition hover:border-[#53d7ff]/50 hover:text-[#8bdcff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#53d7ff] sm:bottom-8 sm:right-[6rem]"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
          type="button"
        >
          <ArrowUp aria-hidden="true" size={19} />
        </button>
      )}

      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[70] flex justify-end bg-[#03040b]/75 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        inert={!isOpen}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
      >
        <section
          aria-labelledby="callback-title"
          aria-modal={isOpen}
          className={`relative h-full w-full max-w-[520px] overflow-y-auto border-l border-white/10 bg-[#0c0e1b] p-5 shadow-[-24px_0_80px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-out motion-reduce:transition-none sm:p-8 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          id="callback-drawer"
          ref={drawerRef}
          role="dialog"
        >
            <button
              aria-label="Close call-back form"
              className="absolute right-4 top-4 grid size-10 place-items-center text-[#aeb8ca] transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#53d7ff]"
              onClick={closeDrawer}
              type="button"
            >
              <X size={21} aria-hidden="true" />
            </button>

            <div className="mb-6 pr-10">
              <span className="mb-4 grid size-12 place-items-center rounded-full border border-[#53d7ff]/30 bg-[#087fff]/10 text-[#53d7ff]">
                <MessageCircle size={21} aria-hidden="true" />
              </span>
              <h2
                className="mb-2 text-[26px] font-semibold tracking-[-0.04em] text-white sm:text-[30px]"
                id="callback-title"
              >
                Request a Call Back
              </h2>
              <p className="mb-0 text-[15px] leading-[1.7] text-[#b0b7ca]">
                Share your details and our team can follow up about your enquiry.
              </p>
            </div>

            <form
              className="space-y-4"
              noValidate
              onSubmit={handleSubmit(submitCallback)}
            >
              <CallbackField
                label="Name"
                error={errors.name?.message}
                id="callback-name"
                {...register("name")}
              />
              <CallbackField
                label="Email"
                error={errors.email?.message}
                id="callback-email"
                type="email"
                {...register("email")}
              />
              <CallbackField
                label="Contact number (optional)"
                error={errors.phone?.message}
                id="callback-phone"
                type="tel"
                {...register("phone")}
              />
              <div className="flex flex-col gap-2">
                <label
                  className="text-[13px] font-medium text-[#d9e1ef]"
                  htmlFor="callback-service"
                >
                  Service you&apos;re interested in
                </label>
                <select
                  className="min-h-12 w-full border border-white/15 bg-[#090a17] px-3 text-[15px] text-white focus:border-[#53d7ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue/60"
                  id="callback-service"
                  {...register("service")}
                  aria-invalid={!!errors.service}
                  aria-describedby={
                    errors.service ? "callback-service-error" : undefined
                  }
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span
                    className="text-[12px] text-[#ffb4b4]"
                    id="callback-service-error"
                  >
                    {errors.service.message}
                  </span>
                )}
              </div>

              {feedback && (
                <p
                  className={`mb-0 flex items-start gap-2 text-[13px] leading-relaxed ${
                    feedback.tone === "success"
                      ? "text-[#8ee7bb]"
                      : "text-[#ffb4b4]"
                  }`}
                  role={feedback.tone === "error" ? "alert" : "status"}
                >
                  {feedback.tone === "success" && (
                    <CheckCircle2
                      className="mt-0.5 shrink-0"
                      size={16}
                      aria-hidden="true"
                    />
                  )}
                  {feedback.message}
                </p>
              )}

              <button
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-blue bg-blue px-5 text-[15px] font-semibold text-white transition hover:bg-[#2690ff] disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      className="animate-spin"
                      size={18}
                      aria-hidden="true"
                    />
                    Sending request...
                  </>
                ) : (
                  <>
                    Submit request
                    <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
              {siteConfig.phone && (
                <p className="mb-0 text-center text-xs text-[#8d98aa]">
                  Prefer to call now?{" "}
                  <a
                    className="text-[#86caff] underline underline-offset-2"
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                  >
                    {siteConfig.phone}
                  </a>
                </p>
              )}
            </form>
        </section>
      </div>
    </>
  );
}

type CallbackFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "className"
> & {
  label: string;
  error?: string;
};

const CallbackField = forwardRef<HTMLInputElement, CallbackFieldProps>(
  function CallbackField({ label, error, id, ...inputProps }, ref) {
    const errorId = `${id}-error`;

    return (
      <div className="flex flex-col gap-2">
        <label
          className="text-[13px] font-medium text-[#d9e1ef]"
          htmlFor={id}
        >
          {label}
        </label>
        <input
          className="min-h-12 w-full border border-white/15 bg-[#090a17] px-3 text-[15px] text-white placeholder:text-[#778397] focus:border-[#53d7ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue/60"
          id={id}
          ref={ref}
          {...inputProps}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
        {error && (
          <span className="text-[12px] text-[#ffb4b4]" id={errorId}>
            {error}
          </span>
        )}
      </div>
    );
  }
);

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-8"
      fill="none"
      viewBox="0 0 32 32"
    >
      <path
        d="M16 3.2A12.6 12.6 0 0 0 5.18 22.26L4 28l5.9-1.54A12.6 12.6 0 1 0 16 3.2Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M12.15 10.1c-.25-.56-.52-.57-.76-.58h-.65c-.23 0-.61.09-.93.44-.32.35-1.22 1.19-1.22 2.9s1.25 3.36 1.42 3.59c.18.23 2.42 3.87 5.97 5.27 2.95 1.16 3.55.93 4.19.87.64-.06 2.07-.84 2.36-1.65.29-.81.29-1.5.2-1.65-.09-.14-.32-.23-.67-.41-.35-.17-2.07-1.02-2.39-1.13-.32-.12-.55-.18-.78.17-.23.35-.9 1.13-1.1 1.36-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.75-1.04-.93-1.74-2.08-1.94-2.43-.2-.35-.02-.54.15-.71.15-.15.35-.41.53-.61.17-.2.23-.35.35-.58.12-.23.06-.44-.03-.61-.09-.18-.78-1.9-1.07-2.58Z"
        fill="currentColor"
      />
    </svg>
  );
}
