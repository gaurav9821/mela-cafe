import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

interface ImageWithFallbackProps extends Omit<ImageProps, "src"> {
  src: string | null;
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackLabel = "Mela Café",
  className,
  ...props
}: ImageWithFallbackProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-forest/10 border border-gold/30 text-forest/60 font-serif text-sm p-6 text-center",
          className
        )}
      >
        <span>{fallbackLabel}</span>
      </div>
    );
  }

  return <Image src={src} alt={alt} className={className} {...props} />;
}
