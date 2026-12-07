import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { IMAGES } from '../../data/products';
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from '../../services/api/productApi';
import { addToast } from '../../features/ui/uiSlice';
import { validateEmail } from '../../utils/formatters';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import ProductCard from '../../components/product/ProductCard';
import MagneticButton from '../../components/animations/MagneticButton';
import RevealSection from '../../components/animations/RevealSection';
import LuxuryImage from '../../components/common/LuxuryImage';
import { SkeletonCard } from '../../components/common/SkeletonCard';

gsap.registerPlugin(ScrollTrigger);

const PerfumeSculptureCanvas = React.lazy(() =>
  import('../../components/three/PerfumeSculptureCanvas')
);

const COLLECTION_TABS = [
  { id: 'featured', label: 'Featured Edit' },
  { id: 'newArrival', label: 'New Arrivals' },
  { id: 'bestSeller', label: 'Best Sellers' },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const reducedMotion = useReducedMotion();

  const heroRef = useRef(null);
  const heroImageRef = useRef(null);
  const campaignBannerRef = useRef(null);
  const gridRef = useRef(null);

  const [activeTab, setActiveTab] = useState('featured');
  const [activeCategoryPreview, setActiveCategoryPreview] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const { data: products = [], isLoading: productsLoading } = useGetProductsQuery();
  const { data: categories = [] } = useGetCategoriesQuery();

  const displayedProducts = useMemo(() => {
    if (activeTab === 'newArrival') {
      return products.filter((p) => p.newArrival).slice(0, 6);
    }
    if (activeTab === 'bestSeller') {
      return products.filter((p) => p.bestSeller).slice(0, 6);
    }
    return products.filter((p) => p.featured).slice(0, 6);
  }, [products, activeTab]);

  // GSAP Hero Entrance & Parallax Scrub
  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (heroImageRef.current) {
        gsap.to(heroImageRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (campaignBannerRef.current) {
        gsap.fromTo(
          campaignBannerRef.current,
          { scale: 1.06 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: campaignBannerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Staggered Product Card Entrances on tab/scroll
  useEffect(() => {
    if (reducedMotion || !gridRef.current || productsLoading) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-grid-item',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab, productsLoading, reducedMotion]);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      dispatch(
        addToast({
          title: 'Invalid Email Address',
          description: 'Please enter a valid email address to subscribe.',
          tone: 'info',
        })
      );
      return;
    }
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
    dispatch(
      addToast({
        title: 'Private Dispatch Confirmed',
        description: 'You will receive seasonal lookbooks and salon invitations.',
      })
    );
  };

  const hoveredCategory = categories[activeCategoryPreview] || categories[0];

  return (
    <div>
      {/* 1. Full-Screen Editorial Hero */}
      <section
        ref={heroRef}
        className="relative h-[86vh] min-h-[580px] max-h-[920px] w-full overflow-hidden bg-[#111111]"
      >
        <div ref={heroImageRef} className="absolute inset-0 will-change-transform">
          <LuxuryImage
            src={IMAGES.heroCampaign}
            alt="Maison Noir Autumn Winter editorial campaign in travertine gallery"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/30 to-[#111111]/15" />

        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 lg:pb-20 flex flex-col justify-end">
          <div className="max-w-3xl text-[#F5F2EB]">
            <p className="hero-stagger text-xs tracking-[0.24em] uppercase text-[#B49A70]">
              Collection IV · Paris &amp; Milan
            </p>
            <h1 className="hero-stagger font-serif text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-[-0.01em] mt-3 font-normal">
              Silence in Form, Permanence in Craft.
            </h1>
            <p className="hero-stagger mt-4 text-sm sm:text-base text-[#E2DDD3] max-w-xl leading-relaxed">
              Architectural double-faced cashmere, hand-finished Swiss calibers,
              and botanical extraits composed for enduring wardrobes.
            </p>
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Link to="/shop">
                <MagneticButton className="px-8 py-4 bg-[#F5F2EB] text-[#171717] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#B49A70] hover:text-[#111111] transition-colors inline-flex items-center gap-3 whitespace-nowrap">
                  <span>Explore the Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
              <a
                href="#atelier-3d"
                className="px-7 py-4 border border-[#F5F2EB]/40 text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:border-[#B49A70] hover:text-[#B49A70] transition-colors whitespace-nowrap"
              >
                3D Fragrance Study
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections / New Arrivals / Best Sellers Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#171717]/12">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
                Seasonal Wardrobe
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mt-2">
                Curated Atelier Pieces
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-6">
              {COLLECTION_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-1.5 text-xs tracking-[0.16em] uppercase transition-colors border-b whitespace-nowrap ${
                      active
                        ? 'text-[#171717] border-[#171717] font-medium'
                        : 'text-[#77736D] border-transparent hover:text-[#171717]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase text-[#B49A70] hover:text-[#171717] transition-colors whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </RevealSection>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {productsLoading
            ? Array.from({ length: 6 }).map((_, idx) => <SkeletonCard key={idx} />)
            : displayedProducts.map((product) => (
                <div key={product.id} className="product-grid-item">
                  <ProductCard product={product} />
                </div>
              ))}
        </div>
      </section>

      {/* 3. Interactive 3D Fragrance & Materiality Showcase */}
      <section
        id="atelier-3d"
        className="bg-[#111111] text-[#F5F2EB] py-20 lg:py-28 border-y border-[#26231F]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <RevealSection className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B49A70]">
              Haute Parfumerie · Grasse
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.08]">
              Nocturne d’Ambre &amp; The Tactile Vessel
            </h2>
            <p className="text-sm sm:text-base text-[#C2BCB2] leading-relaxed">
              Macerated for twelve weeks in French oak, housed within hand-blown
              optical glass and crowned with solid brushed champagne brass.
              Rotate the flacon, elevate the weighted cap, and inspect each
              elixir formulation in real time.
            </p>

            <div className="pt-4 border-t border-[#2B2823] grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#8C867D]">
                  Concentration
                </p>
                <p className="mt-1 font-serif text-xl text-[#F5F2EB]">
                  32% Extrait Pure
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#8C867D]">
                  Vessel Material
                </p>
                <p className="mt-1 font-serif text-xl text-[#F5F2EB]">
                  Smoked Crystal &amp; Brass
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/product/mn-05"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#B49A70] text-[#111111] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#CBB38A] transition-colors"
              >
                <span>Acquire the Extrait — $340</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="w-full h-[540px] sm:h-[620px] bg-[#181715] flex items-center justify-center text-xs tracking-[0.2em] uppercase text-[#8C867D]">
                  Initializing Atelier 3D Viewport...
                </div>
              }
            >
              <PerfumeSculptureCanvas />
            </Suspense>
          </div>
        </div>
      </section>

      {/* 4. Interactive Category Showcases & Brand Storytelling */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <RevealSection>
              <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
                Departments
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mt-2">
                Explore by Discipline
              </h2>
            </RevealSection>

            <div className="mt-8 divide-y divide-[#171717]/12 border-y border-[#171717]/12">
              {categories.map((cat, idx) => {
                const isActive = idx === activeCategoryPreview;
                return (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                    onMouseEnter={() => setActiveCategoryPreview(idx)}
                    onFocus={() => setActiveCategoryPreview(idx)}
                    className="group py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="text-xs tabular-nums text-[#77736D]">
                        0{idx + 1}
                      </span>
                      <div>
                        <span
                          className={`font-serif text-2xl sm:text-3xl transition-colors ${
                            isActive
                              ? 'text-[#171717]'
                              : 'text-[#59554F] group-hover:text-[#171717]'
                          }`}
                        >
                          {cat.name}
                        </span>
                        <p className="text-xs text-[#77736D] mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? 'text-[#B49A70] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#77736D]'
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[420px] lg:min-h-[580px] bg-[#EAE4D7] overflow-hidden editorial-image-zoom">
              {hoveredCategory && (
                <>
                  <LuxuryImage
                    src={hoveredCategory.image}
                    alt={hoveredCategory.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 text-[#F5F2EB]">
                    <p className="text-xs tracking-[0.2em] uppercase text-[#B49A70]">
                      {hoveredCategory.count} Curated Pieces
                    </p>
                    <h3 className="font-serif text-3xl mt-1">
                      {hoveredCategory.name}
                    </h3>
                    <Link
                      to={`/shop?category=${encodeURIComponent(hoveredCategory.slug)}`}
                      className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase border-b border-[#F5F2EB]/60 pb-1 hover:border-[#B49A70] hover:text-[#B49A70] transition-colors"
                    >
                      <span>Enter Department</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Width Campaign Banner & Brand Philosophy */}
      <section className="relative h-[68vh] min-h-[460px] max-h-[720px] w-full overflow-hidden bg-[#111111]">
        <div ref={campaignBannerRef} className="absolute inset-0 will-change-transform">
          <LuxuryImage
            src={IMAGES.chronographWatch}
            alt="Maison Noir Chronomètre Noir Calibre 04 on travertine stone"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/88 via-[#111111]/55 to-transparent" />
        <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center">
          <RevealSection className="max-w-xl text-[#F5F2EB] space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B49A70]">
              Maison Philosophy · Geneva &amp; Paris
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.08]">
              Designed to Outlast Seasons, Never Trends.
            </h2>
            <p className="text-sm sm:text-base text-[#D6D0C6] leading-relaxed">
              Every silhouette, Swiss mechanical movement, and calfskin seam is
              produced in strictly numbered runs across family-owned European
              workshops.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="px-7 py-3.5 bg-[#F5F2EB] text-[#171717] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#B49A70] transition-colors"
              >
                Read Our Philosophy
              </Link>
              <Link
                to="/shop?category=Watches"
                className="px-7 py-3.5 border border-[#F5F2EB]/40 text-[#F5F2EB] text-xs tracking-[0.18em] uppercase hover:border-[#B49A70] transition-colors"
              >
                Explore Horology
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 6. Editorial Newsletter Subscription */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28">
        <RevealSection>
          <div className="bg-white border border-[#171717]/10 px-6 sm:px-12 lg:px-20 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs tracking-[0.2em] uppercase text-[#B49A70]">
                The Private Dispatch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Receive Seasonal Editions &amp; Salon Invitations
              </h2>
              <p className="text-sm text-[#77736D] max-w-md leading-relaxed">
                Quietly delivered once a month—never promotional clutter. Early
                access to numbered horology releases and bespoke atelier previews.
              </p>
            </div>

            <div className="lg:col-span-6">
              {newsletterSubmitted ? (
                <div className="flex items-center gap-3 p-4 border border-[#B49A70]/50 bg-[#F5F2EB] text-sm">
                  <Check className="w-4 h-4 text-[#B49A70] shrink-0" />
                  <span>
                    Thank you. Your address has been added to the Maison Noir
                    private ledger.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3.5 bg-[#F5F2EB] border border-[#171717]/20 text-sm focus:border-[#171717] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase hover:bg-[#2B2B2B] transition-colors whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
