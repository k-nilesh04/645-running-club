import { useState } from "react";

const faqs = [
  { q: "Where do we meet every Sunday?", a: "We meet at Dwarka Sector 19B Park at 6:15 AM. Look for the 645 Run Club group when you arrive." },
  { q: "Do I need running experience to join?", a: "Not at all. Choose 3 KM, 5 KM or 10 KM according to your comfort. Walking and taking breaks are welcome." },
  { q: "What should I bring?", a: "Wear comfortable running shoes and clothes, bring water, and arrive a little early so you can meet the group." },
  { q: "Is there a free way to participate?", a: "Yes. The weekly Sunday run is open to everyone. Optional premium membership is separate from joining a run." },
  { q: "How do I register for a run?", a: "Create an account, then visit Sunday runs to see upcoming meetups and register." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="faq-list">
      {faqs.map((item, index) => (
        <div key={item.q} className="faq-item">
          <h3><button type="button" className="faq-trigger" aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex((current) => current === index ? null : index)}><span><span className="mr-4 font-display text-sm text-[#e34f2b]">0{index + 1}</span>{item.q}</span><span aria-hidden="true" className="font-display text-2xl">{openIndex === index ? "−" : "+"}</span></button></h3>
          {openIndex === index && <p id={`faq-answer-${index}`} className="faq-answer">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
