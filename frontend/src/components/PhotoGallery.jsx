const discovered = import.meta.glob("../clubImage/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" });
const images = Object.entries(discovered)
  // k.png duplicates c.png; a.png is already used as the homepage hero.
  .filter(([path]) => !path.endsWith("/k.png") && !path.endsWith("/a.png"))
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, src]) => src);

function PhotoLane({ items, reverse = false, label }) {
  if (!items.length) return null;
  const loop = [...items, ...items];

  return (
    <div className={`photo-marquee-lane ${reverse ? "photo-marquee-right" : ""}`} aria-label={label}>
      <div className="photo-marquee-track">
        {loop.map((src, index) => (
          <figure className="photo-marquee-item" key={`${label}-${index}`} aria-hidden={index >= items.length}>
            <img
              src={src}
              alt={index < items.length ? `645 Run Club community moment ${index + 1}` : ""}
              loading="lazy"
              decoding="async"
            />
            <figcaption><span>645 Run Club</span><span> / {String((index % items.length) + 1).padStart(2, "0")}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function PhotoGallery() {
  if (!images.length) return null;
  const midpoint = Math.ceil(images.length / 2);
  const firstLane = images.slice(0, midpoint);
  const secondLane = images.slice(midpoint).length ? images.slice(midpoint) : firstLane;

  return (
    <section className="photo-gallery-section" aria-label="645 Run Club moving photo gallery">
      <div className="photo-gallery-heading mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Real people. Real moments.</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold uppercase leading-[1] tracking-[-.025em] text-white sm:text-5xl">Sunday, as it happens<span className="text-primary">.</span></h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/55">A moving glimpse of the 645 community, week after week.</p>
        </div>
        <span className="hidden shrink-0 border-y border-[var(--club-line)] py-2 text-[10px] font-bold uppercase tracking-[.18em] text-offwhite/50 sm:block">Dwarka · New Delhi</span>
      </div>

      <div className="photo-marquee" onMouseEnter={(event) => event.currentTarget.classList.add("is-paused")} onMouseLeave={(event) => event.currentTarget.classList.remove("is-paused")}>
        <PhotoLane items={firstLane} label="Photo lane one" />
        <PhotoLane items={secondLane} reverse label="Photo lane two" />
      </div>
    </section>
  );
}
