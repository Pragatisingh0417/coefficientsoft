const optionalValue = (value: string | undefined) => value?.trim() || null;

export const siteConfig = {
  name: "CoefficientSoft",
  tagline: "Engineering Ideas into Reality.",
  url: optionalValue(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://coefficientsoft.vercel.app",
  contactEmail: optionalValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: optionalValue(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "+91 9958775015",
  whatsapp: optionalValue(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "+91 9958775015",
  social: {
    instagram: optionalValue(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: optionalValue(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    linkedin: optionalValue(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },
};

export const socialLinks = [
  { name: "instagram", label: "Instagram" },
  { name: "facebook", label: "Facebook" },
  { name: "linkedin", label: "LinkedIn" },
] as const;