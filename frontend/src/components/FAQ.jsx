import { useState } from "react";

const faqs = [
  { q: "Where do we meet every Sunday?", a: "We meet at Dwarka Sector 19B Park at 6:15 AM. Look for the 645 Run Club group." },
  { q: "Do I need running experience to join?", a: "Not at all. Choose from 3 km, 5 km or 10 km and take the route at a pace that feels right for you." },
  { q: "What should I bring?", a: "Wear comfortable running clothes and shoes, and bring water. Arrive a little early so you can meet the group before setting off." },
  { q: "Is there a free way to participate?", a: "Yes. Showing up for the Sunday run is free. Optional membership plans are available on the Join page." },
  { q: "What do I get with a premium subscription?", a: "The current membership plan and included benefits are listed on the Join page. Check there for the latest details before subscribing." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="faq-list max-w-4xl">
      {faqs.map((item, index) => {
        const open = openIndex === index;
        const answerId = `faq-answer-${index}`;
        return (
          <article key={item.q} className="faq-row border-b border-[var(--club-line)]">
            <button type="button" className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left" aria-expanded={open} aria-controls={answerId} onClick={() => setOpenIndex(open ? null : index)}>
              <span className="font-display text-lg font-semibold sm:text-xl">{item.q}</span>
              <span className="faq-symbol shrink-0 font-display text-2xl" aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
            {open && <div id={answerId} className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-offwhite/65">{item.a}</div>}
          </article>
        );
      })}
    </div>
  );
}