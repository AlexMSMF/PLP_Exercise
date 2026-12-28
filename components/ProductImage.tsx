"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageProps = {
  src: string;
};

export function ProductImage({ src }: ProductImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  if (status === "error") {
    return (
      <div className="flex h-48 items-center justify-center rounded bg-zinc-100 text-sm text-zinc-600">
        Image unavailable
      </div>
    );
  }

  return (
    <div className="relative h-48">
      {status === "loading" && (
        <div className="absolute inset-0 animate-pulse rounded bg-zinc-200" />
      )}
      {/* Empty alt: the card's title already names the product. */}
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-contain"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}
