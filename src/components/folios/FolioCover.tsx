import { ArrowRight, BookOpen, Mail, MapPin, Phone } from 'lucide-react';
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

const QUICK_LAUNCH_CATEGORIES = [
  {
    id: 'industrial',
    kicker: 'FOLIO 03 · INDUSTRIAL',
    title: 'Industrial & Multistage',
    spec: 'Up to 300 M³/hr · > 560 M Head',
    models: 'Type RC · AOH · R 51C Pulley · In-Line · Combo',
    image: '/assets/web/Slim_Vertical_Multistage_Pump_on_White_bg_removed.png_8a7d3b2d.webp',
  },
  {
    id: 'regenerative',
    kicker: 'FOLIO 04 · DATASHEETS',
    title: 'Domestic & Regenerative',
    spec: '0.5 to 1.5 HP · 6.5m Suction Lift',
    models: 'BRIJ 05/10 · MAXFLOW 075 · Golden Midget · Mini Marvel',
    image: '/assets/web/maxflow_05.webp',
  },
  {
    id: 'immersion',
    kicker: 'FOLIO 05 · IMMERSION & RH',
    title: 'Coolant Immersion & RH 37',
    spec: 'Up to 440 LPM · Up to 24 M Head',
    models: 'RPC-05 / 1 / 2 Coolant · RH 37 Centrifugal',
    image: '/assets/web/RHI_37_b75ce070.webp',
  },
  {
    id: 'firefighting',
    kicker: 'FOLIO 06 · FIRE & THERMAL',
    title: 'Fire & Hot Water Systems',
    spec: 'Up to 410 M³/hr · 14-Part Skid',
    models: 'Vertical In-Line · Jockey · Hot Water Loop',
    image: '/assets/web/DSCN9938-removebg-preview_b0cc5ee2.webp',
  },
  {
    id: 'pressure',
    kicker: 'FOLIO 07 · PRESSURE PUMPS',
    title: 'Hydro-Pneumatic Boosters',
    spec: '0.5 HP Domestic to Triplex Skid',
    models: 'HPBS BRIJ · Mini · AJM SS · Twin & Triplex',
    image: '/assets/web/hpbs_brij_1_hp_29a12c6c.webp',
  },
  {
    id: 'roplants',
    kicker: 'FOLIO 08 · PURIFICATION',
    title: 'Reverse Osmosis (RO) Plants',
    spec: 'Industrial & 500 LPH Portable RO',
    models: 'RO Skid + DG Set · Heavy Setup · 500 LPH Mobile',
    image: '/assets/web/Premium_RO_Water_Treatment_Plant_Showcase_1bb791fe.webp',
  },
  {
    id: 'treatment',
    kicker: 'FOLIO 09 · SOFTENER & FILTER',
    title: 'Water Softeners & Filters',
    spec: 'Ion-Exchange & Multi-Port Media',
    models: 'Twin Softener · Rooftop Plant · General Filter',
    image: '/assets/web/Raj_Pumps_Commercial_General_Filter_bdde73f5.webp',
  },
  {
    id: 'heritage',
    kicker: 'FOLIO 02 & 10 · PROFILE',
    title: 'Heritage, Foundry & Index',
    spec: 'Since 1966 · ISO 9001-2015',
    models: 'Jodhpur Foundry · Test Bed · Full Directory',
    image: '/assets/web/VERTICAL_MULTISTAGE_RC_SERIES_PUMP_72b407f0.webp',
  },
];

export function FolioCover({ onNavigate }: FolioCoverProps) {
  return (
    <section className="space-y-8 sm:space-y-10">
      {/* Executive Midnight Sapphire & Brass Frontispiece Cover */}
      <div className="relative overflow-hidden rounded-2xl border border-[#D4B475]/35 bg-gradient-to-br from-[#071529] via-[#0E2A56] to-[#081936] text-[#FAF8F3] p-6 sm:p-10 lg:p-14 shadow-[0_28px_70px_-24px_rgba(7,21,41,0.55)] folio-sheet">
        {/* Precision Drafted Architectural Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-4 rounded-xl border border-[#D4B475]/20"
        />

        {/* Ambient Sapphire Hydraulic Radial Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-[520px] w-[520px] rounded-full bg-[#245EB8]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 h-[360px] w-[360px] rounded-full bg-[#D4B475]/10 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Official Raj Pumps Brand Lockup, Typography & Primary Entry */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Official Raj Pumps Logo Plaque + Provenance */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <div className="inline-flex w-fit items-center rounded-xl bg-white px-4 py-2.5 sm:px-5 sm:py-3 shadow-[0_12px_30px_rgba(0,0,0,0.34)] ring-2 ring-white/90">
                <img
                  src={COMPANY_INFO.logo}
                  alt="RAJ PUMPS — Simply the Best"
                  fetchPriority="high"
                  decoding="sync"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>
              <div className="space-y-0.5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E5CFA0]">
                  {COMPANY_INFO.certification}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B7C7DF]">
                  {COMPANY_INFO.brandCorporate} · EST. 1966 · JODHPUR
                </p>
              </div>
            </div>

            {/* Monumental Cover Headline */}
            <div className="space-y-3.5">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.8rem] font-semibold tracking-[-0.02em] leading-[1.03] text-[#FAF8F3]">
                Precision Hydraulic Engineering{' '}
                <span className="italic font-normal text-[#E5CFA0]">Since 1966</span>
              </h1>
              <p className="font-sans text-sm sm:text-[16px] leading-[1.7] text-[#C8D4E8] max-w-xl">
                {COMPANY_INFO.distinction}. Official engineering monograph covering over 350 industrial multistage,
                side-channel, regenerative, pressure booster, fire-fighting, RO, and water treatment systems.
              </p>
            </div>

            {/* Luminous Champagne-Hairline Key Metrics Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-y border-white/14 py-5">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB3D1]">Experience</dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F3] tabular-nums mt-0.5">
                  {COMPANY_INFO.legacyYears}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB3D1]">Pump Range</dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F3] tabular-nums mt-0.5">
                  {COMPANY_INFO.sizesCount} Types
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB3D1]">Max Head (RC)</dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-[#E5CFA0] tabular-nums mt-0.5">
                  &gt; 560 m
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9FB3D1]">Quality Std</dt>
                <dd className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F3] tabular-nums mt-0.5">
                  ISO 9001
                </dd>
              </div>
            </dl>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('industrial')}
                className="min-h-[46px] inline-flex items-center gap-2.5 rounded-xl bg-[#D4B475] text-[#09182E] px-6 py-3 text-sm font-semibold tracking-wide shadow-[0_10px_28px_-8px_rgba(212,180,117,0.55)] transition-all hover:bg-[#E5CFA0] hover:-translate-y-0.5 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Explore Product Catalogue
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pressure')}
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/8 text-[#FAF8F3] px-5 py-3 text-sm font-medium tracking-wide backdrop-blur-sm transition-all hover:bg-white/15 hover:border-white/40 cursor-pointer"
              >
                Pressure Boosters &amp; Systems
              </button>
            </div>
          </div>

          {/* Right: Clean Single Flagship Museum Studio Showcase */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[400px] rounded-2xl border border-[#D4B475]/25 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-[#051022]/75 px-6 pt-7 pb-6 backdrop-blur-sm shadow-[0_24px_48px_-18px_rgba(0,0,0,0.55)]">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5CFA0] mb-3">
                <span>FLAGSHIP SERIES</span>
                <span>TYPE RC MULTISTAGE</span>
              </div>

              <div className="relative h-[300px] sm:h-[340px] flex items-center justify-center">
                {/* Architectural concentric reticle & radiant studio floor */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 360"
                  className="pointer-events-none absolute inset-0 m-auto h-full w-full opacity-70"
                >
                  <defs>
                    <radialGradient id="coverWaveGlow" cx="50%" cy="72%" r="45%">
                      <stop offset="0%" stopColor="#6DB2FF" stopOpacity="0.34" />
                      <stop offset="65%" stopColor="#2A65B8" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#091C3A" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="180" cy="175" r="150" fill="none" stroke="#D4B475" strokeWidth="0.6" strokeOpacity="0.35" strokeDasharray="3 6" />
                  <circle cx="180" cy="175" r="112" fill="none" stroke="#8FB8FF" strokeWidth="0.6" strokeOpacity="0.28" />
                  <ellipse cx="180" cy="300" rx="145" ry="30" fill="url(#coverWaveGlow)" />
                  <ellipse cx="180" cy="304" rx="130" ry="22" fill="none" stroke="#8FC1FF" strokeWidth="0.9" strokeOpacity="0.38" />
                </svg>

                <img
                  src="/assets/web/Slim_Vertical_Multistage_Pump_on_White_bg_removed.png_8a7d3b2d.webp"
                  alt="Raj Pumps Type RC Vertical Multistage In-Line Centrifugal Pump Flagship"
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-10 h-[92%] w-auto max-w-full object-contain drop-shadow-[0_26px_42px_rgba(0,0,0,0.65)]"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-white/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#B7C7DF]">
                <span>UP TO 90 M³/HR</span>
                <span className="text-[#E5CFA0]">&gt; 560 M HEAD</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* App-First Visual Product & System Quick Launcher (All 8 Core Divisions) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9C7032]">
              INTERACTIVE PRODUCT DIRECTORY
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] mt-0.5">
              Tap Any Division to Inspect Specs &amp; Performance Curves
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5C5852]">
            10 Monograph Folios · Verified Specifications
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_LAUNCH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate(cat.id)}
              className="group text-left rounded-2xl border border-[#141413]/10 bg-white/90 p-4 transition-all duration-300 hover:bg-white hover:-translate-y-0.5 hover:border-[#10356B]/30 hover:shadow-[0_18px_36px_-18px_rgba(16,53,107,0.22)] flex flex-col justify-between gap-3.5 cursor-pointer"
            >
              <div className="h-36 w-full rounded-xl studio-pedestal border border-[#141413]/8 p-3 flex items-center justify-center overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_10px_14px_rgba(20,20,19,0.12)]"
                />
              </div>

              <div className="min-w-0 flex-1 flex flex-col justify-between">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032]">
                    {cat.kicker}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#141413] leading-snug mt-0.5 group-hover:text-[#10356B] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[#10356B] tabular-nums mt-1">{cat.spec}</p>
                </div>

                <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#141413]/8">
                  <p className="text-xs text-[#5C5852] line-clamp-1">{cat.models}</p>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5C5852] opacity-45 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-[#10356B]" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Direct Customer Inquiry & Jodhpur Factory Strip */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/80 px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3 text-xs text-[#5C5852]">
          <MapPin className="h-4 w-4 shrink-0 text-[#9C7032] mt-0.5 sm:mt-0" />
          <span>
            <strong className="font-semibold text-[#141413]">{COMPANY_INFO.brandCorporate}</strong> · {COMPANY_INFO.address}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <a
            href={`tel:${COMPANY_INFO.mobile}`}
            className="min-h-[40px] inline-flex items-center gap-2 rounded-lg border border-[#141413]/12 bg-[#FAF8F3] px-3.5 py-2 text-[#141413] hover:border-[#10356B] hover:text-[#10356B] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#10356B]" />
            +91 {COMPANY_INFO.mobile}
          </a>
          <a
            href={`mailto:${COMPANY_INFO.emails[0]}`}
            className="min-h-[40px] inline-flex items-center gap-2 rounded-lg border border-[#141413]/12 bg-[#FAF8F3] px-3.5 py-2 text-[#141413] hover:border-[#10356B] hover:text-[#10356B] transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[#9C7032]" />
            {COMPANY_INFO.emails[0]}
          </a>
          <button
            type="button"
            onClick={() => onNavigate('index')}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#141413] text-[#FAF8F3] px-4 py-2 hover:bg-[#10356B] transition-colors cursor-pointer"
          >
            Full Directory
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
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
            src="/assets/web/VERTICAL_MULTISTAGE_RC_SERIES_PUMP_72b407f0.webp"
            alt="Vertical Multistage Pump Assembly with Precision-Cast Impellers & Diffusers"
            plateCode="ARCHIVE · IN-HOUSE CASTING & CNC"
            caption="Fig. 2.1 — Vertical Multistage In-Line Centrifugal Pump paired with precision-cast Stainless Steel impellers, diffusers & CNC-machined seal components produced at our Jodhpur foundry."
            aspectClass="aspect-[4/4]"
            maxImgHeight="max-h-[340px]"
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
