import { LightboxImage } from "./LightboxImage";

interface ImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageGridProps {
  images: ImageItem[];
  columns?: 1 | 2 | 3;
  caption?: string;  // caption for the entire grid
}

export function ImageGrid({ images, columns = 2, caption }: ImageGridProps) {
  const gridClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  }[columns];

  if (images.length === 1) {
    return (
      <figure className="my-8">
        <LightboxImage
          aspectRatio="16/9"
          src={images[0].src}
          alt={images[0].alt}
        />
        {(images[0].caption || caption) && (
          <figcaption className="text-center text-sm text-muted mt-3 font-mono">
            {images[0].caption ?? caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="my-8">
      <div className={`grid ${gridClass} gap-3`}>
        {images.map((img, i) => (
          <div key={i} className="flex flex-col gap-2">
            <LightboxImage src={img.src} alt={img.alt} aspectRatio="4/3" />
            {img.caption && (
              <p className="text-xs text-muted font-mono text-center">{img.caption}</p>
            )}
          </div>
        ))}
      </div>
      {caption && !images.some((img) => img.caption) && (
        <figcaption className="text-center text-sm text-muted mt-3 font-mono">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
