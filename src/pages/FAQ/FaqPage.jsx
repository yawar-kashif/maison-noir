import { useState } from 'react';
import { FAQ_ITEMS } from '../../data/products';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-14 lg:py-24">
      <div className="pb-10 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
          Client Guidance
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="mt-8 divide-y divide-[#171717]/12 border-b border-[#171717]/12">
        {FAQ_ITEMS.map((item, idx) => {
          const open = openIndex === idx;
          return (
            <div key={item.question} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : idx)}
                className="w-full flex items-center justify-between gap-6 text-left"
              >
                <span className="font-serif text-xl sm:text-2xl">
                  {item.question}
                </span>
                <span className="text-lg text-[#77736D] shrink-0">
                  {open ? '−' : '+'}
                </span>
              </button>
              {open && (
                <p className="mt-3 text-sm text-[#59554F] leading-relaxed max-w-2xl">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
