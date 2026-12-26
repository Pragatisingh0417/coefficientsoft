import Image from "next/image";
import type { LucideIcon } from "lucide-react";

type ServiceIconProps = {
  icon: LucideIcon;
  brandAsset?: string;
  label: string;
  size?: number;
  decorative?: boolean;
  className?: string;
  colorful?: boolean;
};

export default function ServiceIcon({
  icon: Icon,
  brandAsset,
  label,
  size = 20,
  decorative = true,
  className = "",
  colorful = false,
}: ServiceIconProps) {
  if (brandAsset) {
    return (
      <Image
        alt={decorative ? "" : `${label} brand logo`}
        aria-hidden={decorative ? "true" : undefined}
        className={`object-contain ${className}`}
        height={size}
        src={brandAsset}
        style={
          colorful
            ? undefined
            : { filter: "brightness(0) invert(1)" }
        }
        width={size}
      />
    );
  }

  return (
    <Icon
      aria-hidden={decorative ? "true" : undefined}
      className={className}
      size={size}
      strokeWidth={1.7}
    />
  );
}
