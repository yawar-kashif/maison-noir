export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-14 lg:py-24 space-y-8">
      <div className="pb-8 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
          Legal Notice
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">
          Terms &amp; Conditions
        </h1>
      </div>

      <div className="space-y-4 text-sm text-[#59554F] leading-relaxed">
        <h2 className="font-serif text-2xl text-[#171717]">
          1. Boutique Availability &amp; Pricing
        </h2>
        <p>
          All creations are offered subject to atelier availability. Prices are
          displayed in USD unless otherwise specified and exclude applicable
          regional import duties where noted at checkout.
        </p>

        <h2 className="font-serif text-2xl text-[#171717] pt-4">
          2. Intellectual Property
        </h2>
        <p>
          All Maison Noir trademarks, timepiece calibers, fragrance formulations,
          and editorial photography remain the exclusive intellectual property of
          Maison Noir SAS.
        </p>
      </div>
    </div>
  );
}
