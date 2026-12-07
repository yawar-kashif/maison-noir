import { useState } from 'react';

export default function LuxuryImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'MAISON NOIR',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br from-[#EAE4D7] to-[#D8CFC0] text-[#171717] ${containerClassName}`}
      >
        <div className="text-center px-4">
          <p className="font-serif text-lg tracking-[0.18em] uppercase">
            {fallbackTitle}
          </p>
          <p className="text-[11px] text-[#77736D] mt-1 tracking-wider uppercase">
            Editorial Archive
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
