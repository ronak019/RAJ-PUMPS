import { useState } from 'react';
import { Expand, X } from 'lucide-react';

interface SpecimenPlateProps {
  src: string;
  alt: string;
  caption: string;
  plateCode?: string;
  aspectClass?: string;
  maxImgHeight?: string;
  presentation?: 'specimen' | 'fullbleed' | 'artwork';
}

export function SpecimenPlate({
  src,
  alt,
  caption,
  plateCode,
  aspectClass = 'aspect-[4/3]',
  maxImgHeight = 'max-h-[340px]',
  presentation = 'specimen',
}: SpecimenPlateProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const isFullbleed = presentation === 'fullbleed';
  const isArtwork = presentation === 'artwork';

  return (
    <>
      <figure className="group flex flex-col">
        <div
          className={`relative ${aspectClass} w-full overflow-hidden rounded-xl border border-[#141413]/10 ${
            isFullbleed
              ? 'bg-[#0E223D] flex items-center justify-center'
              : isArtwork
                ? 'bg-white flex items-center justify-center p-2 sm:p-3'
                : 'studio-pedestal flex items-center justify-center p-6 sm:p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65)]'
          }`}
        >
          {!loaded && !failed && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-[#EAE6DC]/55"
            />
          )}
          {plateCode && (
            <span
              className={`absolute top-3.5 left-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] ${
                isFullbleed || isArtwork
                  ? 'rounded bg-[#0A1931]/80 px-2 py-0.5 text-[#FAF8F3] backdrop-blur-sm'
                  : 'text-[#5C5852]'
              }`}
            >
              {plateCode}
            </span>
          )}
          <button
            type="button"
            onClick={() => !failed && setZoomed(true)}
            aria-label={`Inspect ${alt}`}
            className="no-print absolute top-3 right-3 z-10 rounded-lg border border-[#141413]/12 bg-white/85 backdrop-blur-sm p-2 text-[#141413] opacity-80 transition-all hover:opacity-100 hover:scale-105 cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" />
          </button>

          {!failed ? (
            <img
              src={src}
              alt={alt}
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`${
                loaded ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-300 ${
                isFullbleed
                  ? 'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                  : isArtwork
                    ? 'h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]'
                    : `${maxImgHeight} w-auto max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] drop-shadow-[0_22px_28px_rgba(20,20,19,0.14)]`
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-6 border border-dashed border-[#141413]/15 rounded-lg w-full h-full">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C5852]">
                Engineering Specimen
              </span>
              <span className="font-serif text-lg text-[#141413] mt-1">{alt}</span>
            </div>
          )}
        </div>
        <figcaption className="mt-3 font-serif text-[13.5px] italic leading-snug text-[#5C5852] pl-0.5">
          {caption}
        </figcaption>
      </figure>

      {zoomed && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/75 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#FAF8F3] p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#141413]/10 pb-4 mb-6">
              <div>
                {plateCode && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                    {plateCode}
                  </p>
                )}
                <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] mt-0.5">
                  {alt}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close specimen view"
                className="rounded-lg border border-[#141413]/15 bg-white p-2 text-[#141413] hover:bg-[#F2EFE7] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center studio-pedestal rounded-xl border border-[#141413]/10 p-8 min-h-[320px] max-h-[65vh]">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[54vh] w-auto max-w-full object-contain drop-shadow-[0_26px_32px_rgba(20,20,19,0.18)]"
              />
            </div>
            <p className="mt-4 font-serif text-sm italic text-[#5C5852]">{caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
