import { ArrowRight, BookOpen } from 'lucide-react';
import {
  COMPANY_INFO,
  ENGINEERED_SYSTEMS_LIST,
  HERITAGE_TIMELINE,
  INFRASTRUCTURE_PILLARS,
  MANUFACTURING_ACTIVITIES,
} from '../../data/monographData';
import { SpecimenPlate } from '../SpecimenPlate';

interface FolioCoverProps {
  onNavigate: (folioId: string) => void;
}

export function FolioCover({ onNavigate }: FolioCoverProps) {
  return (
    <section className="space-y-10">
      {/* Luxury Editorial Monograph Cover Spread */}
      <div className="relative overflow-hidden rounded-2xl border border-[#141413]/10 bg-white/80 backdrop-blur-md p-7 sm:p-12 lg:p-16 atelier-grid-bg folio-sheet">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
              <span>MONOGRAPH VOL. I</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.certification}</span>
              <span aria-hidden="true">·</span>
              <span>JODHPUR, INDIA</span>
            </div>

            <div className="space-y-4">
              <p className="font-serif text-xl sm:text-2xl italic text-[#5C5852]">
                {COMPANY_INFO.brandPrimary} — “{COMPANY_INFO.taglinePrimary}” &amp; {COMPANY_INFO.brandCorporate}
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.15rem] font-semibold tracking-[-0.025em] leading-[1.02] text-[#141413]">
                Precision Hydraulic Engineering Since 1966
              </h1>
              <p className="font-sans text-base sm:text-[17px] leading-[1.7] text-[#5C5852] max-w-xl">
                An archival technical monograph presenting the complete industrial, regenerative, immersion,
                fire-fighting, and turnkey water systems engineered and tested in Jodhpur.
              </p>
            </div>

            {/* Clean Hairline Key Figures Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[#141413]/10 py-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">Experience</dt>
                <dd className="font-serif text-3xl sm:text-[2.1rem] font-semibold text-[#141413] tabular-nums mt-1">
                  {COMPANY_INFO.legacyYears}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">Pump Range</dt>
                <dd className="font-serif text-3xl sm:text-[2.1rem] font-semibold text-[#141413] tabular-nums mt-1">
                  {COMPANY_INFO.sizesCount} Types
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">Founded</dt>
                <dd className="font-serif text-3xl sm:text-[2.1rem] font-semibold text-[#141413] tabular-nums mt-1">
                  1966 / 1981
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">Max Head (RC)</dt>
                <dd className="font-serif text-3xl sm:text-[2.1rem] font-semibold text-[#10356B] tabular-nums mt-1">
                  &gt; 560 m
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('heritage')}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#141413] text-[#FAF8F3] px-6 py-3.5 text-sm font-medium tracking-wide shadow-sm transition-all hover:bg-[#10356B] hover:-translate-y-0.5 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Begin Reading Monograph
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('regenerative')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#141413]/20 bg-white/70 text-[#141413] px-5 py-3.5 text-sm font-medium tracking-wide transition-all hover:bg-white hover:border-[#141413]/40 cursor-pointer"
              >
                Inspect Technical Datasheets
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            {/* Subtle vector architectural reticle framing the sculptural casting */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-30"
            >
              <circle cx="200" cy="190" r="175" fill="none" stroke="#9C7032" strokeWidth="0.6" strokeDasharray="3 6" />
              <circle cx="200" cy="190" r="138" fill="none" stroke="#141413" strokeWidth="0.4" />
            </svg>
            <SpecimenPlate
              src="/assets/aistudio/ISH_R_51C_Golden_Centrifugal_Pump_Poster_bg_removed.png_bd57930f.png"
              alt="Raj Pumps Signature Bronze-Finish Side Channel Casting"
              plateCode="FRONTISPIECE · PLATE I"
              caption="Fig. 1.1 — Signature embossed 'R' cast pump body engineered with high-tensile bronze craftsmanship."
              aspectClass="aspect-[4/4]"
              maxImgHeight="max-h-[360px]"
            />
          </div>
        </div>
      </div>

      {/* Airy Four-Chapter Preview Ledger */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            id: 'industrial',
            num: 'FOLIO 03',
            title: 'Industrial Multistage',
            meta: 'Type RC · AOH · Type R · Vertical In-Line · Combo',
          },
          {
            id: 'regenerative',
            num: 'FOLIO 04',
            title: 'Regenerative Datasheets',
            meta: 'BRIJ 05/10 · MAXFLOW · Golden Midget · Mini Marvel',
          },
          {
            id: 'immersion',
            num: 'FOLIO 05',
            title: 'Immersion & RH 37',
            meta: 'RPC-05 / 1 / 2 Coolant · Motor Blueprints · RH 37',
          },
          {
            id: 'firefighting',
            num: 'FOLIO 06–07',
            title: 'Fire & Fluid Systems',
            meta: '14-Part Fire Package · Boosters · RO · Hot Water',
          },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="text-left rounded-xl border border-[#141413]/10 bg-white/70 p-6 transition-all duration-300 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(20,20,19,0.12)] cursor-pointer group"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
              {item.num}
            </span>
            <h2 className="font-serif text-2xl font-semibold text-[#141413] mt-1.5 flex items-center justify-between">
              {item.title}
              <ArrowRight className="h-4 w-4 opacity-40 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100 text-[#10356B]" />
            </h2>
            <p className="text-xs text-[#5C5852] mt-2 leading-relaxed">{item.meta}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

export function FolioHeritage({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section className="space-y-10">
      {/* Chapter Header */}
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
          FOLIO 02 · COMPANY PROFILE &amp; INFRASTRUCTURE
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          A Heritage of Metallurgy &amp; Hydraulic Design
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          With more than 59 years of experience and recognition as the Biggest Pump Manufacturer of Rajasthan,
          Raj Pumps produces over 350 sizes and types of pumps under ISO 9001-2015 quality certification.
        </p>
      </header>

      {/* Two-Column Editorial Essay + Chronology */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 space-y-8">
          <div className="rounded-2xl border border-[#141413]/10 bg-white/80 p-7 sm:p-10 folio-sheet">
            <h2 className="font-serif text-3xl font-semibold text-[#141413] border-b border-[#141413]/10 pb-4 mb-6">
              Chronicle: 1966 to Present
            </h2>
            <p className="font-sans text-[15.5px] leading-[1.75] text-[#141413] first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:leading-none first-letter:text-[#10356B] mb-8">
              Beginning as a dedicated manufacturing unit in 1966, Raj Pumps forged its technical foundation
              through international engineering training in Japan before establishing full-scale production in
              Jodhpur in 1981 to serve demanding industrial, domestic, and export duties.
            </p>

            <div className="divide-y divide-[#141413]/10">
              {HERITAGE_TIMELINE.map((item) => (
                <div key={item.year} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5">
                  <div className="sm:col-span-3 font-mono text-sm font-medium text-[#10356B] tabular-nums">
                    {item.year}
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-serif text-xl font-semibold text-[#141413]">{item.heading}</h3>
                    <p className="text-sm text-[#5C5852] leading-[1.65] mt-1.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Infrastructure Pillars */}
          <div className="rounded-2xl border border-[#141413]/10 bg-white/80 p-7 sm:p-10 folio-sheet">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
              IN-HOUSE MANUFACTURING INFRASTRUCTURE
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1 mb-6">
              Four Integrated Foundry &amp; Testing Bays
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {INFRASTRUCTURE_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3]/70 p-5"
                >
                  <span className="font-mono text-xs text-[#9C7032]">{pillar.code}</span>
                  <h3 className="font-serif text-xl font-semibold text-[#141413] mt-1">{pillar.title}</h3>
                  <p className="text-xs text-[#5C5852] leading-relaxed mt-2">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Margin Visuals & Manufacturing Scope */}
        <div className="lg:col-span-5 space-y-8">
          <SpecimenPlate
            src="/assets/aistudio/Slim_Vertical_Multistage_Pump_on_White_bg_removed.png_8a7d3b2d.png"
            alt="In-Line Multistage Pump Assembly in Stainless Steel & Cast Iron"
            plateCode="ARCHIVE · 1981 DESIGN LINEAGE"
            caption="Fig. 2.1 — In-line multistage pump construction originally developed in Stainless Steel, Bronze, Cast Iron, and their combinations."
            aspectClass="aspect-[4/4]"
            maxImgHeight="max-h-[300px]"
          />

          <div className="rounded-2xl border border-[#141413]/10 bg-white/80 p-7 space-y-6 folio-sheet">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                MANUFACTURING ACTIVITIES
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
                Ten Core Pumping Sectors
              </h3>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 text-xs text-[#141413]">
                {MANUFACTURING_ACTIVITIES.map((act, i) => (
                  <li key={act} className="flex items-baseline gap-2.5 border-b border-[#141413]/8 pb-2">
                    <span className="font-mono text-[10px] text-[#5C5852]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                ENGINEERED FLUID SYSTEMS
              </p>
              <ul className="mt-3 space-y-2.5 text-xs text-[#141413]">
                {ENGINEERED_SYSTEMS_LIST.map((sys) => (
                  <li key={sys} className="flex items-center justify-between border-b border-[#141413]/8 pb-2">
                    <span className="font-medium">{sys}</span>
                    <span className="font-mono text-[10px] text-[#10356B]">TURNKEY</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('industrial')}
              className="w-full rounded-lg inline-flex items-center justify-center gap-2 bg-[#141413] text-[#FAF8F3] py-3 px-4 text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#10356B] transition-colors cursor-pointer"
            >
              Explore Industrial Pump Plates
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
