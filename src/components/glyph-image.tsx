"use client";

import Image, { getImageProps, type StaticImageData } from "next/image";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { GlyphField, type GlyphRest } from "@/lib/glyph-field";

type Props = {
  src: string | StaticImageData;
  /** Replaces `src` on phones. */
  phoneSrc?: string | StaticImageData;
  alt: string;
  sizes: string;
  /** What shows when nobody is touching it. */
  rest: GlyphRest;
  position?: { x: number; y: number };
  cell?: { width: number; height: number };
  trail?: { radius: number; decay: number };
  /** Goes from false to true when the image comes into view. */
  active?: boolean;
  preload?: boolean;
  className?: string;
};

const TOP_LEFT = { x: 0, y: 0 };
const CELL = { width: 9, height: 14 };
const TRAIL = { radius: 5, decay: 1.5 };

export function GlyphImage({
  src,
  phoneSrc,
  alt,
  sizes,
  rest,
  position = TOP_LEFT,
  cell = CELL,
  trail = TRAIL,
  active = true,
  preload = false,
  className = "",
}: Props) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<GlyphField | null>(null);
  const activeRef = useRef(active);
  const { x, y } = position;
  const { width, height } = cell;
  const { radius, decay } = trail;

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image) return;
    // Reduced motion keeps the plain picture.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let field: GlyphField | null = null;
    const fontFamily = getComputedStyle(canvas).fontFamily;
    const refresh = () => field?.measure();
    const resize = new ResizeObserver(refresh);
    const theme = new MutationObserver(refresh);
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");

    const start = async () => {
      await Promise.all([
        image.decode().catch(() => undefined),
        document.fonts.load(`600 14px ${fontFamily}`).catch(() => undefined),
      ]);
      if (disposed || !image.naturalWidth) return;

      field = new GlyphField({
        canvas,
        image,
        rest,
        cell: { width, height },
        position: { x, y },
        fontFamily,
        trail: { radius, decay },
      });
      fieldRef.current = field;
      canvas.dataset.ready = "true";
      if (rest === "glyph") field.settle();
      else if (activeRef.current) field.sweep();

      resize.observe(canvas);
      theme.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      scheme.addEventListener("change", refresh);
      image.addEventListener("load", refresh);
    };
    void start();

    return () => {
      disposed = true;
      fieldRef.current = null;
      resize.disconnect();
      theme.disconnect();
      scheme.removeEventListener("change", refresh);
      image.removeEventListener("load", refresh);
      field?.destroy();
    };
  }, [src, rest, x, y, width, height, radius, decay]);

  useEffect(() => {
    if (active && !activeRef.current) fieldRef.current?.settle();
    activeRef.current = active;
  }, [active]);

  const track = (event: ReactPointerEvent) =>
    fieldRef.current?.moveTo(event.clientX, event.clientY);

  return (
    <span
      className={`glyph-image ${className}`}
      onPointerMove={track}
      onPointerLeave={() => fieldRef.current?.leave()}
    >
      <picture>
        {phoneSrc && (
          <source
            media="(max-width: 639px)"
            srcSet={getImageProps({ src: phoneSrc, alt: "", fill: true, sizes }).props.srcSet}
            sizes={sizes}
          />
        )}
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          loading={preload ? undefined : "eager"}
          draggable={false}
          style={{ objectPosition: `${x * 100}% ${y * 100}%` } as CSSProperties}
        />
      </picture>
      <canvas ref={canvasRef} aria-hidden />
    </span>
  );
}
