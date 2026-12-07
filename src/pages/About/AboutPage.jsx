import { Link } from 'react-router-dom';
import { IMAGES } from '../../data/products';
import LuxuryImage from '../../components/common/LuxuryImage';
import RevealSection from '../../components/animations/RevealSection';

export default function AboutPage() {
  return (
    <div>
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.22em] uppercase text-[#B49A70]">
            The House · Est. Paris
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] mt-3">
            Quiet Architecture for the Modern Wardrobe.
          </h1>
          <p className="text-base sm:text-lg text-[#59554F] mt-6 leading-relaxed">
            Founded in Paris between Place Vendôme and the Jardin des Tuileries,
            Maison Noir rejects seasonal noise in favor of enduring proportions,
            traceable raw materials, and European craft mastery.
          </p>
        </div>

        <div className="mt-14 aspect-[16/9] bg-[#EAE4D7] overflow-hidden">
          <LuxuryImage
            src={IMAGES.heroCampaign}
            alt="Maison Noir Paris architectural salon"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="bg-white border-y border-[#171717]/10 py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-12">
          <RevealSection className="space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B49A70]">
              01 · Tailoring
            </p>
            <h2 className="font-serif text-3xl">Milan &amp; Lyon</h2>
            <p className="text-sm text-[#59554F] leading-relaxed">
              Double-faced cashmere from Biella and 30-momme Mulberry silk woven
              in Lyon are hand-finished with French internal seams for weightless
              drape.
            </p>
          </RevealSection>

          <RevealSection delay={0.08} className="space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B49A70]">
              02 · Horology
            </p>
            <h2 className="font-serif text-3xl">Geneva</h2>
            <p className="text-sm text-[#59554F] leading-relaxed">
              Each Chronomètre Noir timepiece is regulated across five positions
              by independent Geneva watchmakers and cased in solid 18k champagne
              gold.
            </p>
          </RevealSection>

          <RevealSection delay={0.16} className="space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#B49A70]">
              03 · Parfumerie
            </p>
            <h2 className="font-serif text-3xl">Grasse</h2>
            <p className="text-sm text-[#59554F] leading-relaxed">
              Our extraits macerate for twelve weeks in small glass amphorae,
              highlighting raw frankincense, Calabrian bergamot, and aged oud.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 text-center">
        <h2 className="font-serif text-3xl sm:text-5xl">
          Experience the Current Collection
        </h2>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/shop"
            className="px-8 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
          >
            Enter Boutique
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 border border-[#171717]/25 text-xs tracking-[0.2em] uppercase hover:border-[#171717] transition-colors"
          >
            Book a Private Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}
