import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-28 text-center">
      <p className="text-xs tracking-[0.24em] uppercase text-[#B49A70]">404</p>
      <h1 className="font-serif text-4xl sm:text-6xl mt-3">
        Page Not Found in Archive
      </h1>
      <p className="text-sm text-[#77736D] mt-4 max-w-md mx-auto">
        The requested collection or editorial entry has moved or is no longer
        published.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/"
          className="px-8 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
        >
          Return Home
        </Link>
        <Link
          to="/shop"
          className="px-8 py-4 border border-[#171717]/25 text-xs tracking-[0.2em] uppercase hover:border-[#171717] transition-colors"
        >
          Explore Boutique
        </Link>
      </div>
    </div>
  );
}
