import { useState } from 'react';
import { FIRE_FIGHTING_DATA, WATER_SYSTEMS_DATA } from '../../data/monographData';
import { SpecimenPlate } from '../SpecimenPlate';

export function FolioFireFighting() {
  const [activeComp, setActiveComp] = useState(FIRE_FIGHTING_DATA.components14[0]);

  return (
    <section className="space-y-8">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9B1C1C]">
          FOLIO 06 · FIRE PROTECTION &amp; VERTICAL IN-LINE PACKAGE SYSTEMS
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

      {/* Interactive 14-Component Fire Package Architecture */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 folio-sheet">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#141413]/10 pb-5 mb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9B1C1C]">
              VERTICAL IN-LINE FIRE PACKAGE SYSTEM
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">
              Fourteen Integrated Skid Components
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
    </section>
  );
}

export function FolioWaterSystems() {
  const { hydroBooster, roSystems, hotWater } = WATER_SYSTEMS_DATA;
  const [activePhase, setActivePhase] = useState(hydroBooster.operatingCycle[0]);

  return (
    <section className="space-y-12">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
          FOLIO 07 · ENGINEERED WATER &amp; PRESSURE SYSTEMS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          Hydro-Pneumatic, RO &amp; Hot Water Systems
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          Complete factory-assembled fluid systems pairing Raj Pumps multistage and centrifugal pumps with
          pressure vessels, automated control panels, and water purification hardware.
        </p>
      </header>

      {/* 7.A Hydro-Pneumatic Boosters */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-8 folio-sheet">
        <div className="border-b border-[#141413]/10 pb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#10356B]">
            SYSTEM 07.A · DOMESTIC &amp; COMMERCIAL
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mt-1">
            {hydroBooster.title}
          </h2>
          <p className="text-sm text-[#5C5852] mt-1">{hydroBooster.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SpecimenPlate
            src={hydroBooster.commercialImage}
            alt="Commercial Triplex Hydro-Pneumatic Booster System"
            plateCode="PLATE 07.1"
            caption={hydroBooster.commercialCaption}
            aspectClass="aspect-[4/3]"
            maxImgHeight="max-h-[260px]"
          />
          <SpecimenPlate
            src={hydroBooster.domesticImage}
            alt="Compact Domestic Twin Booster Skid"
            plateCode="PLATE 07.2"
            caption={hydroBooster.domesticCaption}
            aspectClass="aspect-[4/3]"
            maxImgHeight="max-h-[260px]"
          />
          <SpecimenPlate
            src={hydroBooster.twinFieldImage}
            alt="Industrial Twin Vertical Multistage Booster Skid"
            plateCode="PLATE 07.3"
            caption={hydroBooster.twinFieldCaption}
            aspectClass="aspect-[4/3]"
            maxImgHeight="max-h-[260px]"
          />
        </div>

        {/* Interactive Operating Cycle */}
        <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                AUTOMATIC PRESSURE CONTROL LOGIC
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-0.5">
                How the Hydro-Pneumatic System Functions
              </h3>
            </div>
            <span className="font-mono text-xs text-[#10356B]">
              Step {activePhase.step} · {activePhase.phase}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {hydroBooster.operatingCycle.map((cycle) => {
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
                  <h4 className="font-serif text-lg font-semibold mt-1">{cycle.phase}</h4>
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
              {hydroBooster.completeSet.map((item) => (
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
              {hydroBooster.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="font-mono text-[#9C7032]">—</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="font-mono text-[11px] text-[#5C5852]">
              Applications: {hydroBooster.applications.join(' · ')}
            </p>
          </div>
        </div>
      </div>

      {/* 7.B Reverse Osmosis & 7.C Hot Water */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-6 folio-sheet">
          <div className="border-b border-[#141413]/10 pb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#10356B]">
              SYSTEM 07.B · PURIFICATION
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">{roSystems.title}</h2>
            <p className="text-sm text-[#5C5852] mt-1">{roSystems.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <SpecimenPlate
              src={roSystems.industrialImage}
              alt="Industrial RO Water Treatment Skid"
              plateCode="PLATE 07.4"
              caption={roSystems.industrialCaption}
              aspectClass="aspect-[4/3]"
              maxImgHeight="max-h-[220px]"
            />
            <SpecimenPlate
              src={roSystems.portableImage}
              alt="Reverse Osmosis Portable Plant"
              plateCode="PLATE 07.5"
              caption={roSystems.portableCaption}
              aspectClass="aspect-[4/3]"
              maxImgHeight="max-h-[220px]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {roSystems.pillars.map((p) => (
              <div key={p.title} className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-4">
                <h3 className="font-serif text-xl font-semibold text-[#141413]">{p.title}</h3>
                <p className="text-xs text-[#5C5852] mt-1.5 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-6 folio-sheet">
          <div className="border-b border-[#141413]/10 pb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
              SYSTEM 07.C · THERMAL LOOP
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">{hotWater.title}</h2>
            <p className="text-sm text-[#5C5852] mt-1">{hotWater.subtitle}</p>
          </div>

          <SpecimenPlate
            src={hotWater.image}
            alt="Hot Water Circulation System"
            plateCode="PLATE 07.6"
            caption={hotWater.imageCaption}
            aspectClass="aspect-[4/4]"
            maxImgHeight="max-h-[260px]"
          />

          <div className="space-y-4">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-1.5 mb-2.5">
                Primary Applications
              </h3>
              <ul className="space-y-1.5 text-sm text-[#141413]">
                {hotWater.applications.map((a) => (
                  <li key={a} className="flex items-start gap-2">
                    <span className="font-mono text-[#9C7032]">—</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-1.5 mb-2.5">
                System Configuration
              </h3>
              <ul className="space-y-1.5 text-xs text-[#5C5852] leading-relaxed">
                {hotWater.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
