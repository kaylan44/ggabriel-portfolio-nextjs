import Image, { StaticImageData } from "next/image";

import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * Displays a mobile screenshot inside a classic smartphone frame
 * (dark bezel, speaker, camera, home bar, side buttons).
 * The screen keeps a 390:844 ratio; taller or wider screenshots are
 * cropped from the top so the header always stays visible.
 */
export function PhoneFrame({ src, alt, className, priority }: PhoneFrameProps) {
  return (
    <div className={cn("relative w-full max-w-[260px]", className)}>
      {/* Side buttons */}
      <span className="absolute -left-[3px] top-[18%] h-[7%] w-[3px] rounded-l-sm bg-zinc-700 dark:bg-zinc-500" />
      <span className="absolute -left-[3px] top-[28%] h-[11%] w-[3px] rounded-l-sm bg-zinc-700 dark:bg-zinc-500" />
      <span className="absolute -right-[3px] top-[24%] h-[14%] w-[3px] rounded-r-sm bg-zinc-700 dark:bg-zinc-500" />

      {/* Body: top and bottom bezels keep the screenshot uncovered */}
      <div className="rounded-[1.75rem] bg-zinc-900 px-[6px] py-6 shadow-xl ring-1 ring-zinc-700/60 dark:bg-zinc-800 dark:ring-zinc-600 sm:rounded-[2.5rem] sm:px-[9px] sm:py-8">
        {/* Speaker and front camera */}
        <span className="absolute left-1/2 top-[10px] h-[4px] w-[22%] sm:top-[14px] sm:h-[5px] -translate-x-1/2 rounded-full bg-zinc-700" />
        <span className="absolute left-[calc(50%+16%)] top-[8px] h-[7px] w-[7px] rounded-full bg-zinc-700 ring-2 ring-zinc-800 dark:bg-zinc-600 dark:ring-zinc-700 sm:top-[12px] sm:h-[9px] sm:w-[9px]" />

        {/* Screen */}
        <div className="relative aspect-[390/844] overflow-hidden rounded-lg bg-muted sm:rounded-xl">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="260px"
            className="object-cover object-top"
            priority={priority}
          />
        </div>

        {/* Home bar */}
        <span className="absolute bottom-[9px] left-1/2 h-[4px] w-[30%] -translate-x-1/2 rounded-full bg-zinc-700 dark:bg-zinc-600 sm:bottom-[13px] sm:h-[5px]" />
      </div>
    </div>
  );
}

interface PhoneGalleryProps {
  images: (StaticImageData | string)[];
  alt: string;
  className?: string;
}

/** Shows several mobile screenshots side by side, each in a PhoneFrame. */
export function PhoneGallery({ images, alt, className }: PhoneGalleryProps) {
  return (
    <div
      className={cn(
        "my-6 flex flex-wrap items-start justify-center gap-4 sm:gap-10",
        className
      )}
    >
      {images.map((img, ind) => (
        <PhoneFrame
          key={ind}
          src={img}
          alt={`${alt} ${ind + 1}`}
          className="w-[calc(50%-0.5rem)] sm:w-[240px]"
        />
      ))}
    </div>
  );
}
