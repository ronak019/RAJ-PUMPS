import { useMemo, useState } from 'react';
import {
  FIRE_FIGHTING_DATA,
  HOT_WATER_DATA,
  PRESSURE_PUMPS_DATA,
  RO_PLANTS_DATA,
  TREATMENT_FILTRATION_DATA,
} from '../../data/monographData';
import { SpecimenPlate } from '../SpecimenPlate';

export function FolioFireFighting() {
  const [activeComp, setActiveComp] = useState(FIRE_FIGHTING_DATA.components14[0]);

  return (
    <section className="space-y-10">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9B1C1C]">
          FOLIO 06 · FIRE PROTECTION &amp; THERMAL CIRCULATION SYSTEMS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          {FIRE_FIGHTING_DATA.title}
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          {FIRE_FIGHTING_DATA.subtitle}
        </p>
      </header>

      {/* Visual Plates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6">
          <SpecimenPlate
            src={FIRE_FIGHTING_DATA.images[0].src}
            alt="Vertical In-Line Fire Fighting Package System"
            plateCode="PLATE 06.A"
            caption={FIRE_FIGHTING_DATA.images[0].caption}
            aspectClass="aspect-[4/3]"
            maxImgHeight="max-h-[320px]"
          />
        </div>
        <div className="lg:col-span-6">
          <SpecimenPlate
            src={FIRE_FIGHTING_DATA.images[1].src}
            alt="Fire Package Manifold & Valve Elevation"
            plateCode="PLATE 06.B"
            caption={FIRE_FIGHTING_DATA.images[1].caption}
            aspectClass="aspect-[4/3]"
            maxImgHeight="max-h-[320px]"
          />
        </div>
      </div>

      {/* Duty Strip & Engineering Advantages */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-8 folio-sheet">
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">
              Main Fire Pump Delivery
            </dt>
            <dd className="font-serif text-3xl font-semibold text-[#9B1C1C] tabular-nums mt-1">
              {FIRE_FIGHTING_DATA.mainPumpDelivery}
            </dd>
          </div>
          <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">
              Main Fire Pump Head
            </dt>
            <dd className="font-serif text-3xl font-semibold text-[#141413] tabular-nums mt-1">
              {FIRE_FIGHTING_DATA.mainPumpHead}
            </dd>
          </div>
          <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">
              Package Configurations
            </dt>
            <dd className="text-xs font-medium text-[#141413] leading-relaxed mt-1.5">
              {FIRE_FIGHTING_DATA.packageNote}
            </dd>
          </div>
        </dl>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#9B1C1C] border-b border-[#141413]/10 pb-2 mb-3.5">
              Pump Specifications &amp; Applications
            </h3>
            <ul className="space-y-2 text-sm text-[#141413] mb-4">
              {FIRE_FIGHTING_DATA.specifications.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <span className="font-mono text-[#9B1C1C]">—</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C5852]">
              Applications: {FIRE_FIGHTING_DATA.applications.join(' · ')}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#10356B] border-b border-[#141413]/10 pb-2 mb-3.5">
              Space &amp; Cost Saving Benefits
            </h3>
            <ul className="space-y-2 text-sm text-[#141413]">
              {FIRE_FIGHTING_DATA.spaceCostBenefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="font-mono text-[#10356B]">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive 14-Component Fire Package Architecture & Blueprint */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-8 folio-sheet">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#141413]/10 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9B1C1C]">
              VERTICAL IN-LINE FIRE PACKAGE SYSTEM
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">
              Fourteen Integrated Skid Components &amp; Core Pumps
            </h2>
          </div>
          <div className="rounded-lg border border-[#141413]/12 bg-[#FAF8F3] px-4 py-2.5 text-xs">
            <span className="font-mono text-[#9B1C1C] mr-2">
              ITEM {String(activeComp.no).padStart(2, '0')}
            </span>
            <span className="font-semibold text-[#141413]">{activeComp.name}:</span>{' '}
            <span className="text-[#5C5852]">{activeComp.role}</span>
          </div>
        </div>

        {/* Full-Width HD Schematic + Large Individual Jockey & Main Fire Pump Specimen Plates */}
        <div className="space-y-6">
          <SpecimenPlate
            src={FIRE_FIGHTING_DATA.schematicImage}
            alt="HD Vertical In-Line Fire Package Engineering Schematic"
            plateCode="BLUEPRINT 06.C · HD SCHEMATIC"
            caption={FIRE_FIGHTING_DATA.schematicCaption}
            aspectClass="aspect-[16/8]"
            presentation="artwork"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpecimenPlate
              src={FIRE_FIGHTING_DATA.jockeyImage}
              alt="Vertical Multistage Jockey Pump"
              plateCode="PLATE 06.4 · JOCKEY PUMP"
              caption="Fig. 6.4 — Vertical multistage pressure-maintenance Jockey Pump (Item 12)."
              aspectClass="aspect-[4/4]"
              maxImgHeight="max-h-[340px]"
            />
            <SpecimenPlate
              src={FIRE_FIGHTING_DATA.mainPumpImage}
              alt="Main Vertical In-Line Fire Fighting Pump"
              plateCode="PLATE 06.5 · MAIN FIRE PUMP"
              caption="Fig. 6.5 — Main Vertical In-Line Centrifugal Fire Fighting Pump (Item 01)."
              aspectClass="aspect-[4/4]"
              maxImgHeight="max-h-[340px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FIRE_FIGHTING_DATA.components14.map((item) => {
            const selected = item.no === activeComp.no;
            return (
              <button
                key={item.no}
                type="button"
                onClick={() => setActiveComp(item)}
                className={`text-left rounded-xl p-4 transition-all cursor-pointer border ${
                  selected
                    ? 'bg-[#141413] text-[#FAF8F3] border-[#141413] shadow-md'
                    : 'bg-[#FAF8F3]/75 text-[#141413] border-[#141413]/10 hover:bg-white hover:border-[#141413]/25'
                }`}
              >
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] ${
                    selected ? 'text-[#E8E2D4]' : 'text-[#9B1C1C]'
                  }`}
                >
                  NO. {String(item.no).padStart(2, '0')}
                </span>
                <p className="font-serif text-lg font-semibold mt-1">{item.name}</p>
                <p className={`text-xs mt-1 leading-snug ${selected ? 'text-[#E8E2D4]/85' : 'text-[#5C5852]'}`}>
                  {item.role}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6.B Hot Water Circulation Systems */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 folio-sheet">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <SpecimenPlate
              src={HOT_WATER_DATA.image}
              alt="Hot Water Circulation System"
              plateCode="PLATE 06.6 · THERMAL LOOP"
              caption={HOT_WATER_DATA.imageCaption}
              aspectClass="aspect-[4/4]"
              maxImgHeight="max-h-[300px]"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-[#141413]/10 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                SYSTEM 06.B · THERMAL CIRCULATION
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">{HOT_WATER_DATA.title}</h2>
              <p className="text-sm text-[#5C5852] mt-1">{HOT_WATER_DATA.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-1.5 mb-3">
                  Primary Applications
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {HOT_WATER_DATA.applications.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="font-mono text-[#9C7032]">—</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-1.5 mb-3">
                  System Configuration
                </h3>
                <ul className="space-y-2 text-xs text-[#5C5852] leading-relaxed">
                  {HOT_WATER_DATA.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="font-mono text-[#10356B]">·</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type PressureTierFilter = 'All' | 'Domestic' | 'Commercial' | 'Industrial';

export function FolioPressurePumps() {
  const [tierFilter, setTierFilter] = useState<PressureTierFilter>('All');
  const [activePhase, setActivePhase] = useState(PRESSURE_PUMPS_DATA.operatingCycle[0]);

  const filteredModels = useMemo(() => {
    if (tierFilter === 'All') return PRESSURE_PUMPS_DATA.models;
    return PRESSURE_PUMPS_DATA.models.filter((m) => m.tier === tierFilter);
  }, [tierFilter]);

  return (
    <section className="space-y-10">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
          FOLIO 07 · HYDRO-PNEUMATIC PRESSURE PUMPS (HPBS)
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          {PRESSURE_PUMPS_DATA.title}
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          {PRESSURE_PUMPS_DATA.subtitle}
        </p>
      </header>

      {/* Interactive Tier Selector */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-2" role="tablist" aria-label="Pressure pump tiers">
          {(['All', 'Domestic', 'Commercial', 'Industrial'] as PressureTierFilter[]).map((tier) => {
            const count =
              tier === 'All'
                ? PRESSURE_PUMPS_DATA.models.length
                : PRESSURE_PUMPS_DATA.models.filter((m) => m.tier === tier).length;
            const active = tierFilter === tier;
            return (
              <button
                key={tier}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTierFilter(tier)}
                className={`min-h-[42px] rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#10356B] text-[#FAF8F3] border-[#10356B] shadow-sm'
                    : 'bg-white/85 text-[#141413] border-[#141413]/12 hover:bg-white hover:border-[#141413]/25'
                }`}
              >
                {tier} ({count})
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C5852]">
          Showing {filteredModels.length} Verified Booster Configurations
        </span>
      </div>

      {/* Pressure Pumps Gallery (Full Un-Cropped Specimens with object-contain) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {filteredModels.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[#141413]/10 bg-white/88 p-6 sm:p-7 flex flex-col justify-between gap-6 folio-sheet"
          >
            <SpecimenPlate
              src={item.image}
              alt={item.name}
              plateCode={`${item.code} · ${item.tier.toUpperCase()}`}
              caption={item.caption}
              aspectClass="aspect-[4/4]"
              maxImgHeight="max-h-[340px]"
              presentation="specimen"
            />

            <div className="space-y-4">
              <div className="border-b border-[#141413]/10 pb-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#10356B]">
                  {item.rating}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] mt-0.5">
                  {item.name}
                </h2>
                <p className="text-sm text-[#5C5852] mt-1.5 leading-relaxed">{item.summary}</p>
              </div>

              <ul className="space-y-1.5 text-xs text-[#141413]">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="font-mono text-[#9C7032]">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* 4-Step Automatic Pressure Control Logic & Complete Supplied Set */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-8 folio-sheet">
        <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                AUTOMATIC PRESSURE CONTROL LOGIC
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#141413] mt-0.5">
                How the Hydro-Pneumatic System Functions
              </h2>
            </div>
            <span className="font-mono text-xs text-[#10356B]">
              Step {activePhase.step} · {activePhase.phase}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRESSURE_PUMPS_DATA.operatingCycle.map((cycle) => {
              const selected = cycle.step === activePhase.step;
              return (
                <button
                  key={cycle.step}
                  type="button"
                  onClick={() => setActivePhase(cycle)}
                  className={`text-left rounded-xl p-4 transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#10356B] text-[#FAF8F3] border-[#10356B] shadow-md'
                      : 'bg-white/85 text-[#141413] border-[#141413]/10 hover:bg-white hover:border-[#141413]/25'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] ${
                      selected ? 'text-[#E8E2D4]' : 'text-[#9C7032]'
                    }`}
                  >
                    PHASE {cycle.step}
                  </span>
                  <h3 className="font-serif text-lg font-semibold mt-1">{cycle.phase}</h3>
                  <p className={`text-xs mt-1.5 leading-relaxed ${selected ? 'text-[#FAF8F3]/90' : 'text-[#5C5852]'}`}>
                    {cycle.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
              Complete Supplied Set
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#141413]">
              {PRESSURE_PUMPS_DATA.completeSet.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-mono text-[#10356B]">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
              System Highlights &amp; Applications
            </h3>
            <ul className="space-y-2 text-sm text-[#141413] mb-3">
              {PRESSURE_PUMPS_DATA.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="font-mono text-[#9C7032]">—</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="font-mono text-[11px] text-[#5C5852]">
              Applications: {PRESSURE_PUMPS_DATA.applications.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FolioROPlants() {
  return (
    <section className="space-y-10">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#10356B]">
          FOLIO 08 · REVERSE OSMOSIS (RO) PLANTS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          {RO_PLANTS_DATA.title}
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          {RO_PLANTS_DATA.subtitle} — powered by Raj Pumps Type RC vertical multistage high-pressure feed pumps.
        </p>
      </header>

      {/* Plate 08.A — Skid-Mounted Industrial RO Plant with KOEL GREEN DG Set Backup */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/88 p-6 sm:p-8 space-y-5 folio-sheet">
        <SpecimenPlate
          src={RO_PLANTS_DATA.industrialImage}
          alt="Industrial Skid-Mounted Reverse Osmosis Plant with KOEL GREEN DG Set Backup"
          plateCode="PLATE 08.A · INDUSTRIAL RO SKID + DG SET"
          caption={RO_PLANTS_DATA.industrialCaption}
          aspectClass="aspect-[16/8]"
          presentation="artwork"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline pt-1">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032]">
              CONTINUOUS POWER &amp; HIGH-PRESSURE FEED
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] mt-0.5">
              Industrial RO Plant with DG Set Backup
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm text-[#5C5852] leading-relaxed">
            Turnkey skid-mounted commercial and industrial RO plant pairing a Raj Pumps Type RC vertical
            multistage high-pressure feed pump, FRP pre-treatment vessel, dual rotameter panel, and micron
            cartridge filtration with a KOEL GREEN silent diesel generator backup for uninterrupted duty.
          </p>
        </div>
      </div>

      {/* Plate 08.B — Large Feature Showcase for 500 LPH Portable RO Plant */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/88 p-6 sm:p-10 folio-sheet">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <SpecimenPlate
              src={RO_PLANTS_DATA.portableImage}
              alt="Raj Pumps 500 LPH Reverse Osmosis Portable Plant"
              plateCode="PLATE 08.B · 500 LPH PORTABLE PLANT"
              caption={RO_PLANTS_DATA.portableCaption}
              aspectClass="aspect-[1/1]"
              presentation="artwork"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="border-b border-[#141413]/10 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                MOBILE STAINLESS STEEL SKID · 500 LPH
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mt-1">
                500 LPH Portable Reverse Osmosis Plant
              </h2>
              <p className="text-sm text-[#5C5852] mt-2 leading-relaxed">
                Self-contained mobile RO purification system mounted on a heavy-duty 304 Stainless Steel
                wheeled trolley frame with integrated raw/product tank, Big Blue cartridge housing, and dual
                Raj Pumps booster &amp; feed pumps.
              </p>
            </div>
            <ul className="space-y-2.5 text-sm text-[#141413]">
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-[#10356B]">—</span>
                <span>Heavy-duty SS wheeled trolley for plug-and-play site deployment</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-[#10356B]">—</span>
                <span>Dedicated FRP media vessel &amp; cartridge pre-filtration stage</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-[#10356B]">—</span>
                <span>Dual Raj Pumps centrifugal/multistage pumps with inline gauges</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-[#10356B]">—</span>
                <span>Ideal for institutions, construction sites, events &amp; community water</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Plate 08.C — Heavy-Duty Commercial Multi-Vessel RO Setup */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/88 p-6 sm:p-8 space-y-5 folio-sheet">
        <SpecimenPlate
          src={RO_PLANTS_DATA.heavySetupImage}
          alt="High-Capacity Multi-Vessel Industrial RO Water Treatment Plant"
          plateCode="PLATE 08.C · HIGH-CAPACITY INDUSTRIAL SETUP"
          caption={RO_PLANTS_DATA.heavySetupCaption}
          aspectClass="aspect-[16/9]"
          presentation="artwork"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline pt-1">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032]">
              HIGH-OUTPUT PROCESS PURIFICATION
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] mt-0.5">
              Heavy-Duty Multi-Vessel Industrial RO Setup
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm text-[#5C5852] leading-relaxed">
            Engineered for factories, bottling units, and high-demand boiler pre-treatment with stainless steel
            pressure vessels, automated multi-meter electrical panel, vertical multistage high-pressure pump,
            and twin storage buffer tanks.
          </p>
        </div>
      </div>

      {/* 4 Engineering Pillars + Target Applications */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 p-6 sm:p-10 space-y-8 folio-sheet">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RO_PLANTS_DATA.pillars.map((p, idx) => (
            <div key={p.title} className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032]">
                PILLAR 0{idx + 1}
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#141413] mt-1">{p.title}</h3>
              <p className="text-xs text-[#5C5852] mt-2 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#141413]/10 pt-6">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] mb-3">
            Primary Industrial &amp; Institutional Applications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-[#141413]">
            {RO_PLANTS_DATA.applications.map((app) => (
              <div key={app} className="rounded-lg border border-[#141413]/10 bg-[#FAF8F3]/70 px-4 py-3 flex items-center gap-2">
                <span className="font-mono text-[#10356B]">—</span>
                <span>{app}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FolioTreatmentAndFilters() {
  const { softeners, generalFilter } = TREATMENT_FILTRATION_DATA;

  return (
    <section className="space-y-10">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#10356B]">
          FOLIO 09 · WATER SOFTENERS &amp; COMMERCIAL GENERAL FILTERS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          {TREATMENT_FILTRATION_DATA.title}
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          {TREATMENT_FILTRATION_DATA.subtitle}
        </p>
      </header>

      {/* Water Softener Plants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {softeners.map((plant) => (
          <article
            key={plant.id}
            className="rounded-2xl border border-[#141413]/10 bg-white/88 p-6 sm:p-8 flex flex-col justify-between gap-6 folio-sheet"
          >
            <SpecimenPlate
              src={plant.id === 'rooftop-softener' ? plant.brochureImage : plant.image}
              alt={plant.name}
              plateCode={plant.code}
              caption={plant.caption}
              aspectClass="aspect-[4/4]"
              presentation="artwork"
            />

            <div className="space-y-4">
              <div className="border-b border-[#141413]/10 pb-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#9C7032]">
                  {plant.code} · ION-EXCHANGE SOFTENER
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] mt-0.5">
                  {plant.name}
                </h2>
              </div>

              <ul className="space-y-2 text-sm text-[#141413]">
                {plant.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="font-mono text-[#10356B]">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Commercial General Filter Plant */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/88 p-6 sm:p-10 folio-sheet">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <SpecimenPlate
              src={generalFilter.image}
              alt={generalFilter.name}
              plateCode={generalFilter.code}
              caption={generalFilter.caption}
              aspectClass="aspect-[4/5]"
              presentation="artwork"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-[#141413]/10 pb-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9C7032]">
                {generalFilter.code} · MULTI-STAGE MEDIA &amp; CARTRIDGE FILTRATION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mt-1">
                {generalFilter.name}
              </h2>
              <p className="text-sm sm:text-base text-[#5C5852] mt-2 leading-relaxed">
                Complete stainless-steel skid-mounted general filtration plant pairing an FRP multi-port depth
                filter vessel with dual Big Blue micron housings and glycerine pressure gauges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                  Engineering Highlights
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {generalFilter.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="font-mono text-[#10356B]">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                  Target Installations
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {generalFilter.applications.map((a, idx) => (
                    <li key={a} className="flex items-baseline gap-2.5 border-b border-[#141413]/8 pb-2">
                      <span className="font-mono text-[10px] text-[#5C5852]">0{idx + 1}</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
