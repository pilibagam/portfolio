"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

interface LightboxProps {
  src: string;
  alt: string;
  caption?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function Lightbox({ src, alt, caption, isOpen, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setVisible(false);
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const id = window.requestAnimationFrame(() => {
      setVisible(true);
      closeButtonRef.current?.focus();
    });

    return () => {
      body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(id);
      const prev = previousFocusRef.current;
      if (prev && typeof prev.focus === "function") {
        prev.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center bg-black/80 px-4 py-4 transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        ref={dialogRef}
        className="relative w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="absolute top-4 right-4 h-11 w-11 rounded-full bg-surface/95 border border-border/80 text-base text-foreground hover:bg-surface-2 hover:border-accent transition-colors"
        >
          ✕
        </button>

        <div className="max-w-[min(100%,_1100px)] max-h-[100%] flex flex-col items-center justify-center">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={900}
            className="max-w-[100%] max-h-[calc(100vh-96px)] object-contain rounded-xl"
          />
          {caption && (
            <p className="mt-3 text-sm text-muted text-center max-w-[min(100%,_900px)]">
              {caption}
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

interface LightboxImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: string;
}

export function LightboxImage({ src, alt, caption, aspectRatio }: LightboxImageProps) {
  const [open, setOpen] = useState(false);

  if (!src) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative w-full overflow-hidden border border-border bg-surface-2 cursor-pointer rounded-lg"
      >
        {aspectRatio ? (
          <div className="relative w-full" style={{ aspectRatio }}>
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={900}
            className="w-full h-auto object-contain"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        )}
      </button>

      <Lightbox src={src} alt={alt} caption={caption} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}

