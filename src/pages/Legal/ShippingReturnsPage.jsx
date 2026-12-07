export default function ShippingReturnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-14 lg:py-24 space-y-12">
      <div className="pb-8 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
          Client Policies
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">
          Shipping &amp; Returns
        </h1>
      </div>

      <section className="space-y-4">
        <h2 className="font-serif text-3xl">Insured Worldwide Delivery</h2>
        <p className="text-sm text-[#59554F] leading-relaxed">
          All Maison Noir parcels are dispatched from our Paris or Milan
          fulfillment ateliers via insured DHL Express air courier. Orders above
          $500 receive complimentary express shipping; orders below $500 carry a
          flat $25 courier charge.
        </p>
        <ul className="space-y-2 text-sm text-[#59554F] pt-2">
          <li>· Europe &amp; UK: 1–2 business days</li>
          <li>· North America: 2–4 business days</li>
          <li>· Asia-Pacific &amp; Rest of World: 3–5 business days</li>
        </ul>
      </section>

      <section className="space-y-4 pt-8 border-t border-[#171717]/12">
        <h2 className="font-serif text-3xl">30-Day Complimentary Returns</h2>
        <p className="text-sm text-[#59554F] leading-relaxed">
          Pieces in unworn condition with intact atelier tags, garment bags, and
          original presentation boxes may be returned within 30 calendar days of
          receipt. Fragrance flacons must remain unopened in sealed cellophane.
        </p>
      </section>
    </div>
  );
}
