import { useState } from "react";

const faqs = [
  { q: "Where do we meet every Sunday?", a: "We meet at Dwarka Sector 19B Park at 6:15 AM. Look for the 645 Run Club group when you arrive." },
  { q: "Do I need running experience to join?", a: "Not at all. Choose 3 km, 5 km or 10 km based on what feels right for you. Walking and jogging are welcome too." },
  { q: "What does it cost to join a Sunday run?", a: "The Sunday community run is open to everyone. Optional paid membership is separate from simply showing up to run." },
  { q: "How do I register for an organised run?", a: "Create an account, verify your email and use the Sunday runs page to register for an upcoming event." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="max-w-3xl divide-y border-y" style={{borderColor:"var(--line)"}}>
      {faqs.map((item,index)=><div key={item.q} className="py-5">
        <button type="button" aria-expanded={openIndex===index} aria-controls={`faq-answer-${index}`} onClick={()=>setOpenIndex(openIndex===index?null:index)} className="flex min-h-12 w-full items-center justify-between gap-5 text-left">
          <span className="font-display text-base font-bold tracking-tight text-black">{item.q}</span>
          <span className="font-display text-xl font-normal text-[#e6532f]" aria-hidden="true">{openIndex===index?"−":"+"}</span>
        </button>
        {openIndex===index&&<p id={`faq-answer-${index}`} className="max-w-2xl pb-2 pr-10 text-sm leading-7 text-black/60">{item.a}</p>}
      </div>)}
    </div>
  );
}