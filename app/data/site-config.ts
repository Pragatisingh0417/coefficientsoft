const optionalValue = (value: string | undefined) => value?.trim() || null;

export const siteConfig = {
  name: "CoefficientSoft",
  tagline: "Engineering Ideas into Reality.",
  url: optionalValue(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://coefficientsoft.vercel.app",
  contactEmail:
    optionalValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ??
    "info@coefficientsoft.com",
  phone: optionalValue(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "+91 9958775015",
  whatsapp: optionalValue(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "+91 9958775015",
  social: {
    instagram:
      optionalValue(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ??
      "https://www.instagram.com/coefficientsoft?evlk=MXZjdjNpOXg4Y2ZuYQ==",
    facebook:
      optionalValue(process.env.NEXT_PUBLIC_FACEBOOK_URL) ??
      "https://www.facebook.com/profile.php?id=61597031163493",
    linkedin:
      optionalValue(process.env.NEXT_PUBLIC_LINKEDIN_URL) ??
      "https://www.linkedin.com/company/coefficientsoft/",
  },
};

export const socialLinks = [
  { name: "instagram", label: "Instagram" },
  { name: "facebook", label: "Facebook" },
  { name: "linkedin", label: "LinkedIn" },
] as const;