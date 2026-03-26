"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  title: string;
  images: string[];
};

export function ProductGallery({ title, images }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="grid gap-4 lg:grid-cols-[6rem_minmax(0,1fr)]">
      <div className="order-2 flex gap-3 overflow-x-auto pb-2 lg:order-1 lg:flex-col lg:overflow-visible">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(image)}
            className={cn(
              "relative aspect-[4/5] w-20 overflow-hidden rounded-[1rem] border border-transparent bg-[#ede7df] transition hover:border-black/20 lg:w-full",
              selectedImage === image && "border-[var(--color-ink)]"
            )}
          >
            <Image src={image} alt={title} fill className="object-cover" sizes="120px" />
          </button>
        ))}
      </div>

      <div className="order-1">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#ede7df]">
          <Image
            key={selectedImage}
            src={selectedImage}
            alt={title}
            fill
            priority
            className="gallery-image-in object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </div>
      </div>
    </div>
  );
}
