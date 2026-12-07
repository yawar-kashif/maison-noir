export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-14 lg:py-24 space-y-8">
      <div className="pb-8 border-b border-[#171717]/12">
        <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
          Legal Notice
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">Privacy Policy</h1>
      </div>

      <p className="text-sm text-[#59554F] leading-relaxed">
        Maison Noir respects client confidentiality and processes personal data in
        accordance with EU GDPR and applicable international privacy statutes.
      </p>

      <div className="space-y-4 text-sm text-[#59554F] leading-relaxed">
        <h2 className="font-serif text-2xl text-[#171717]">
          1. Information Collected
        </h2>
        <p>
          We collect contact details, shipping addresses, and order history solely
          to fulfill boutique acquisitions, provide horology warranty services,
          and share requested editorial dispatches.
        </p>

        <h2 className="font-serif text-2xl text-[#171717] pt-4">
          2. Data Security &amp; Retention
        </h2>
        <p>
          Client records are encrypted in transit and at rest. Maison Noir never
          sells or leases client information to third-party marketing brokers.
        </p>
      </div>
    </div>
  );
}
