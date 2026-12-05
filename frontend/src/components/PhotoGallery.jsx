const discovered = import.meta.glob("../clubImage/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" });
const images = Object.entries(discovered)
  // k.png is a byte-for-byte duplicate of c.png in the existing repository.
  .filter(([path]) => !path.endsWith("/k.png") && !path.endsWith("/a.png"))
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, src]) => src);

const layouts = [
  "gallery-photo gallery-photo--lead",
  "gallery-photo gallery-photo--tall",
  "gallery-photo gallery-photo--wide",
  "gallery-photo gallery-photo--small",
  "gallery-photo gallery-photo--small",
  "gallery-photo gallery-photo--wide",
  "gallery-photo gallery-photo--small",
  "gallery-photo gallery-photo--small",
  "gallery-photo gallery-photo--wide",
];

export default function PhotoGallery() {
  if (!images.length) return null;

  return (
    <section className="photo-gallery-section" aria-label="645 Run Club photo gallery">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Real people. Real moments.</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold uppercase leading-[.92] tracking-[-.05em] text-white sm:text-6xl">Sunday, as it happens<span className="text-primary">.</span></h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">A collection of moments from the 645 Run Club photo archive.</p>
        </div>
        <span className="hidden shrink-0 border-y border-[var(--club-line)] py-2 text-[10px] font-bold uppercase tracking-[.18em] text-offwhite/50 sm:block">Dwarka · New Delhi</span>
      </div>

      <div className="gallery-editorial-grid">
        {images.map((src, index) => (
          <figure key={src} className={layouts[index % layouts.length]}>
            <img src={src} alt={`645 Run Club archive photograph ${index + 1}`} loading="lazy" decoding="async" />
            <figcaption><span>645 Run Club</span><span> / {String(index + 1).padStart(2, "0")}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}