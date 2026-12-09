import { useState } from 'react';
import { motion } from 'motion/react';
import { INDUSTRIAL_PUMP_SERIES } from '../../data/monographData';
import { SpecimenPlate } from '../SpecimenPlate';

export function FolioIndustrial() {
  const [selectedId, setSelectedId] = useState(INDUSTRIAL_PUMP_SERIES[0].id);
  const active = INDUSTRIAL_PUMP_SERIES.find((s) => s.id === selectedId) ?? INDUSTRIAL_PUMP_SERIES[0];

  return (
    <section className="space-y-8">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
          FOLIO 03 · INDUSTRIAL &amp; MULTISTAGE PLATES
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          Multistage, Side Channel &amp; Process Pumps
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          Select any series plate below to inspect verified hydraulic envelopes, applications, and mechanical
          construction from the Raj Pumps industrial catalogue.
        </p>
      </header>

      {/* Modern Series Selector Strip with Mini Visual Thumbnails */}
      <div
        className="no-print grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
        role="tablist"
        aria-label="Industrial pump series"
      >
        {INDUSTRIAL_PUMP_SERIES.map((series) => {
          const isSelected = series.id === active.id;
          return (
            <button
              key={series.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(series.id)}
              className={`relative text-left rounded-xl p-3.5 transition-all cursor-pointer border flex flex-col justify-between min-h-[118px] ${
                isSelected
                  ? 'bg-[#141413] text-[#FAF8F3] border-[#141413] shadow-md'
                  : 'bg-white/80 text-[#141413] border-[#141413]/10 hover:bg-white hover:border-[#141413]/25'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`font-mono text-[10px] tracking-[0.16em] ${
                    isSelected ? 'text-[#E5CFA0]' : 'text-[#9C7032]'
                  }`}
                >
                  {series.code}
                </span>
                <div
                  className={`h-9 w-9 shrink-0 rounded-lg p-1 flex items-center justify-center ${
                    isSelected ? 'bg-white/12' : 'bg-[#FAF8F3] border border-[#141413]/8'
                  }`}
                >
                  <img
                    src={series.image}
                    alt=""
                    aria-hidden="true"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
              <div className="mt-2">
                <span className="block font-serif text-base font-semibold leading-tight">
                  {series.name.split('—')[1]?.trim() || series.name}
                </span>
                <span
                  className={`block font-mono text-[10px] mt-1 tabular-nums ${
                    isSelected ? 'text-[#E8E2D4]/80' : 'text-[#5C5852]'
                  }`}
                >
                  {series.delivery} · {series.head}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Plate Spread */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 folio-sheet"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SpecimenPlate
              src={active.image}
              alt={active.name}
              plateCode={active.code}
              caption={active.imageCaption}
              aspectClass="aspect-[4/4]"
              maxImgHeight="max-h-[340px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-7">
            <div className="border-b border-[#141413]/10 pb-5">
              <div className="flex flex-wrap items-center gap-x-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9C7032]">
                <span>{active.code}</span>
                <span aria-hidden="true">·</span>
                <span>{active.category}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-[#141413] mt-2">
                {active.name}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#5C5852] mt-2.5 leading-[1.7]">
                {active.summary}
              </p>
            </div>

            {/* Verified Duty Envelope */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">
                  Maximum Delivery
                </dt>
                <dd className="font-serif text-3xl font-semibold text-[#10356B] tabular-nums mt-1">
                  {active.delivery}
                </dd>
              </div>
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">
                  Maximum Head
                </dt>
                <dd className="font-serif text-3xl font-semibold text-[#141413] tabular-nums mt-1">
                  {active.head}
                </dd>
              </div>
            </dl>

            {/* Specifications & Applications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3.5">
                  Engineering Specifications
                </h3>
                <ul className="space-y-2.5 text-sm text-[#141413]">
                  {active.specifications.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 leading-snug">
                      <span className="font-mono text-[11px] text-[#9C7032] mt-0.5">—</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3.5">
                  Verified Applications
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {active.applications.map((app, i) => (
                    <li key={app} className="flex items-baseline gap-2.5 border-b border-[#141413]/8 pb-2">
                      <span className="font-mono text-[10px] text-[#5C5852]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Comparative Overview Table across all 5 industrial series */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/75 p-6 sm:p-8 folio-sheet">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
          SERIES SUMMARY MATRIX
        </p>
        <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-5">
          Comparative Hydraulic Range — Industrial &amp; Utility Pumps
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#141413]/20 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C5852]">
                <th className="py-3 pr-4">Plate</th>
                <th className="py-3 pr-4">Pump Series</th>
                <th className="py-3 pr-4">Delivery</th>
                <th className="py-3 pr-4">Head</th>
                <th className="py-3">Primary Duty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141413]/8">
              {INDUSTRIAL_PUMP_SERIES.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelectedId(row.id)}
                  className={`cursor-pointer transition-colors ${
                    row.id === active.id ? 'bg-[#10356B]/[0.05]' : 'hover:bg-[#141413]/[0.025]'
                  }`}
                >
                  <td className="py-3 pr-4 font-mono text-xs text-[#9C7032]">{row.code}</td>
                  <td className="py-3 pr-4 font-medium text-[#141413]">{row.name}</td>
                  <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#10356B]">{row.delivery}</td>
                  <td className="py-3 pr-4 font-mono text-xs tabular-nums text-[#141413]">{row.head}</td>
                  <td className="py-3 text-xs text-[#5C5852]">{row.applications.slice(0, 3).join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
