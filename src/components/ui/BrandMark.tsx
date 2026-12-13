import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  sizes,
}: {
  className?: string;
  sizes: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-full", className)}>
      <Image
        src="/logo/mountain-fauna-logo-v2.webp"
        alt="Mountain Fauna Logo"
        fill
        className="object-contain"
        sizes={sizes}
      />
    </div>
  );
}
