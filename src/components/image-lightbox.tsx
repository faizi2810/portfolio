"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image, { StaticImageData } from "next/image";
import { X } from "lucide-react";

type ImageLightboxProps = {
  src: string | StaticImageData;
  alt: string;
  caption?: string;
  onClose: () => void;
};

// Mount only while open. Rendered into <body> through a portal so the carousel's
// drag handlers and the card's transforms never reach it; the native modal
// <dialog> gives focus trapping and Escape-to-close for free.
export default function ImageLightbox({ src, alt, caption, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={alt}
      onClose={onClose}
      onClick={(event) => {
        // A click on the dark area around the image lands on the dialog itself.
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-0 h-screen max-h-none w-screen max-w-none items-center justify-center bg-transparent p-4 sm:p-8 open:flex backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image"
        className="fixed right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <X className="h-6 w-6" />
      </button>

      <figure className="flex max-h-full flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-200">
        <Image
          src={src}
          alt={alt}
          width={1920}
          height={1080}
          quality={95}
          sizes="90vw"
          className="h-auto max-h-[85vh] w-auto max-w-[90vw] rounded-lg object-contain shadow-2xl"
        />
        {caption && (
          <figcaption className="text-sm text-white/80">{caption}</figcaption>
        )}
      </figure>
    </dialog>,
    document.body
  );
}
