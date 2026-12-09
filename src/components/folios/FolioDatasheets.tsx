import { useState } from 'react';
import { motion } from 'motion/react';
import { REGENERATIVE_DATASHEETS } from '../../data/monographData';
import { PerformanceCurveChart } from '../PerformanceCurveChart';
import { SpecimenPlate } from '../SpecimenPlate';

export function FolioDatasheets() {
  const [selectedId, setSelectedId] = useState(REGENERATIVE_DATASHEETS[0].id);
  const sheet =
    REGENERATIVE_DATASHEETS.find((d) => d.id === selectedId) ?? REGENERATIVE_DATASHEETS[0];

  const allHeads = Array.from(
    new Set(sheet.curves.flatMap((c) => c.points.map((p) => p.headMtrs)))
  ).sort((a, b) => a - b);

  return (
    <section className="space-y-8">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
          FOLIO 04 · DOMESTIC &amp; REGENERATIVE TECHNICAL DATASHEETS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          BRIJ 05/10, MAXFLOW 075, Golden Midget &amp; Mini Marvel
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          Complete verified engineering datasheets featuring exact head-versus-output curves, motor
          parameters, material-of-construction schedules, and dimensional weights.
        </p>
      </header>

      {/* Model Switcher with Visual Pump Thumbnails */}
      <div
        className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Regenerative pump datasheets"
      >
        {REGENERATIVE_DATASHEETS.map((item) => {
          const isSelected = item.id === sheet.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`text-left rounded-xl p-4 transition-all cursor-pointer border flex items-center gap-3.5 min-h-[96px] ${
                isSelected
                  ? 'bg-[#10356B] text-[#FAF8F3] border-[#10356B] shadow-md'
                  : 'bg-white/80 text-[#141413] border-[#141413]/10 hover:bg-white hover:border-[#141413]/25'
              }`}
            >
              <div
                className={`h-14 w-14 shrink-0 rounded-lg p-1.5 flex items-center justify-center ${
                  isSelected ? 'bg-white/95' : 'bg-[#FAF8F3] border border-[#141413]/8'
                }`}
              >
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span
                  className={`block font-mono text-[10px] tracking-[0.16em] ${
                    isSelected ? 'text-[#E5CFA0]' : 'text-[#9C7032]'
                  }`}
                >
                  {item.code}
                </span>
                <span className="block font-serif text-lg font-semibold mt-0.5 leading-tight truncate">
                  {item.name.split('—')[0].trim()}
                </span>
                <span className={`block text-xs mt-0.5 truncate ${isSelected ? 'text-[#E8E2D4]/85' : 'text-[#5C5852]'}`}>
                  {item.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Datasheet Spread */}
      <motion.div
        key={sheet.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-10 folio-sheet"
      >
        {/* Top Row: Plate + Core Motor & Hydraulic Spec */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <SpecimenPlate
              src={sheet.image}
              alt={sheet.name}
              plateCode={sheet.code}
              caption={sheet.imageCaption}
              aspectClass="aspect-[4/3]"
              maxImgHeight="max-h-[260px]"
            />
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-[#141413]/10 pb-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9C7032]">
                {sheet.code} · {sheet.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mt-1">
                {sheet.name}
              </h2>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">Suction Lift</dt>
                <dd className="font-mono text-sm font-medium text-[#141413] mt-1">{sheet.suctionLift}</dd>
              </div>
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5852]">Port / Pipe Size</dt>
                <dd className="font-mono text-sm font-medium text-[#141413] mt-1">{sheet.pipeSize}</dd>
              </div>
            </dl>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                  Motor Specification
                </h3>
                <p className="text-sm text-[#141413] leading-[1.65]">{sheet.motorSummary}</p>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                  Pump Construction &amp; Notes
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {sheet.constructionSummary.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="font-mono text-[11px] text-[#9C7032]">—</span>
                      <span>{c}</span>
                    </li>
                  ))}
                  {sheet.notes.map((n) => (
                    <li key={n} className="flex items-start gap-2 text-xs text-[#5C5852] pt-1">
                      <span className="font-mono text-[11px] text-[#10356B]">*</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Interactive SVG Curve + Exact PDF Performance Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-[#141413]/10 pt-8">
          <div className="lg:col-span-7">
            <PerformanceCurveChart
              curves={sheet.curves}
              flowUnit={sheet.flowUnit}
              title={`${sheet.name} — Verified Head vs. Output`}
            />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
              PERFORMANCE TABLE
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
              Head (Mtrs.) vs. Output ({sheet.flowUnit})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#141413]/20 text-[#5C5852]">
                    <th className="py-2.5 pr-3">Head (m)</th>
                    {sheet.curves.map((c) => (
                      <th key={c.id} className="py-2.5 pr-2">
                        {c.label.split('(')[0].trim()}
                        <span className="block text-[10px] font-normal">{c.power}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8">
                  {allHeads.map((h) => (
                    <tr key={h} className="hover:bg-white/80">
                      <td className="py-2.5 pr-3 font-medium text-[#141413]">{h} m</td>
                      {sheet.curves.map((c) => {
                        const match = c.points.find((p) => p.headMtrs === h);
                        return (
                          <td key={c.id} className="py-2.5 pr-2 text-[#10356B]">
                            {match ? `${match.flow} ${sheet.flowUnit}` : '—'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom Optional Tables: MOC, Sizes & Weights, Schematic Envelope */}
        {(sheet.mocTable || sheet.dimensionsTable || sheet.schematicDimensions) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#141413]/10 pt-8">
            {sheet.mocTable && (
              <div className="lg:col-span-5 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                  10-PART SCHEDULE
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
                  Material of Construction
                </h3>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#141413]/20 font-mono text-[10px] uppercase text-[#5C5852]">
                      <th className="py-2 pr-2">Sr.</th>
                      <th className="py-2 pr-3">Component</th>
                      <th className="py-2">Material</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/8">
                    {sheet.mocTable.map((row) => (
                      <tr key={row.sr}>
                        <td className="py-2 pr-2 font-mono text-[#5C5852] tabular-nums">{row.sr}</td>
                        <td className="py-2 pr-3 font-medium text-[#141413]">{row.part}</td>
                        <td className="py-2 text-[#5C5852]">{row.material}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sheet.dimensionsTable && (
              <div className="lg:col-span-7 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                  INSTALLATION &amp; PACKING
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
                  Sizes &amp; Weights
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                    <thead>
                      <tr className="border-b border-[#141413]/20 text-[10px] uppercase text-[#5C5852]">
                        <th className="py-2 pr-3">Model</th>
                        <th className="py-2 pr-2">A</th>
                        <th className="py-2 pr-2">B</th>
                        <th className="py-2 pr-2">C</th>
                        <th className="py-2 pr-2">Suc × Del</th>
                        <th className="py-2 pr-2">Net / Packed</th>
                        <th className="py-2">L × B × H</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141413]/8">
                      {sheet.dimensionsTable.map((d) => (
                        <tr key={d.model}>
                          <td className="py-3 pr-3 font-semibold text-[#141413]">{d.model}</td>
                          <td className="py-3 pr-2">{d.a}</td>
                          <td className="py-3 pr-2">{d.b}</td>
                          <td className="py-3 pr-2">{d.c}</td>
                          <td className="py-3 pr-2">
                            {d.suc} × {d.del}
                          </td>
                          <td className="py-3 pr-2">
                            {d.netWt} / {d.packedWt}
                          </td>
                          <td className="py-3 text-[#10356B]">{d.overall}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {sheet.schematicDimensions && (
              <div className="lg:col-span-12 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                  OUTLINE SCHEMATIC ENVELOPE
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
                  {sheet.name} Dimensional Reference
                </h3>
                <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {sheet.schematicDimensions.map((dim) => (
                    <div key={dim.label} className="rounded-lg border border-[#141413]/10 bg-white/80 p-3.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5852]">
                        {dim.label}
                      </dt>
                      <dd className="font-mono text-sm font-medium text-[#141413] tabular-nums mt-1">
                        {dim.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
}
