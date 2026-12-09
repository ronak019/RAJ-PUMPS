import { IMMERSION_DATA, RH37_DATA } from '../../data/monographData';
import { PerformanceCurveChart } from '../PerformanceCurveChart';
import { SpecimenPlate } from '../SpecimenPlate';

export function FolioImmersionAndRH() {
  const immersionCurves = IMMERSION_DATA.models.map((m) => ({
    id: m.model,
    label: `${m.model} / ${m.coolantAlias} (${m.kwHp} kW/HP)`,
    power: `${m.kwHp} kW/HP`,
    color: m.color,
    points: m.points,
  }));

  const immersionHeads = [6, 7, 8, 9, 10, 11, 12];

  return (
    <section className="space-y-12">
      {/* Part A: Immersion Pumps */}
      <div className="space-y-8">
        <header className="border-b border-[#141413]/10 pb-7">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
            FOLIO 05 · IMMERSION &amp; LOW-HEAD HIGH-DISCHARGE PLATES
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
            Immersion Pumps &amp; RH 37 Centrifugal
          </h1>
          <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
            Extended-shaft vertical coolant and process immersion pumps (RPC-05, RPC-1, RPC-2) alongside the
            silent RH 37 low-head high-discharge centrifugal pump.
          </p>
        </header>

        <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-10 folio-sheet">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <SpecimenPlate
                src={IMMERSION_DATA.image}
                alt={IMMERSION_DATA.title}
                plateCode="PLATE 05.A"
                caption={IMMERSION_DATA.imageCaption}
                aspectClass="aspect-[3/4]"
                maxImgHeight="max-h-[340px]"
              />
            </div>

            <div className="lg:col-span-8 space-y-7">
              <div className="border-b border-[#141413]/10 pb-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                  {IMMERSION_DATA.subtitle}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mt-1">
                  {IMMERSION_DATA.title}
                </h2>
                <p className="text-sm sm:text-base text-[#5C5852] mt-2.5 leading-[1.7]">{IMMERSION_DATA.summary}</p>
                <p className="font-mono text-xs text-[#10356B] mt-2.5">{IMMERSION_DATA.motorRating}</p>
              </div>

              {/* Technical Data Matrix */}
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] mb-3">
                  RPC Technical Data
                </h3>
                <div className="overflow-x-auto rounded-xl border border-[#141413]/10 bg-[#FAF8F3]">
                  <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                    <thead>
                      <tr className="border-b border-[#141413]/15 text-[#5C5852] uppercase text-[10px]">
                        <th className="py-3 px-4">Model / Coolant</th>
                        <th className="py-3 px-4">kW / HP</th>
                        <th className="py-3 px-4">Current</th>
                        <th className="py-3 px-4">Pipe Size</th>
                        <th className="py-3 px-4">Immersion Depth</th>
                        <th className="py-3 px-4">Flange Dia</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141413]/8">
                      {IMMERSION_DATA.models.map((m) => (
                        <tr key={m.model} className="hover:bg-white/80">
                          <td className="py-3 px-4 font-semibold text-[#141413]">
                            {m.model} · {m.coolantAlias}
                          </td>
                          <td className="py-3 px-4">{m.kwHp}</td>
                          <td className="py-3 px-4">{m.amps}</td>
                          <td className="py-3 px-4">{m.pipeSize}</td>
                          <td className="py-3 px-4 text-[#10356B]">{m.immersionDepth}</td>
                          <td className="py-3 px-4">{m.flangeDia}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Construction & Applications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                    Materials of Construction
                  </h3>
                  <dl className="divide-y divide-[#141413]/8 text-xs">
                    {IMMERSION_DATA.construction.map((c) => (
                      <div key={c.component} className="py-2 flex justify-between gap-2">
                        <dt className="font-medium text-[#141413]">{c.component}</dt>
                        <dd className="text-[#5C5852] text-right">{c.material}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                    Typical Industrial Duties
                  </h3>
                  <ul className="space-y-2 text-xs text-[#141413]">
                    {IMMERSION_DATA.applications.map((a) => (
                      <li key={a} className="flex items-start gap-2">
                        <span className="font-mono text-[#9C7032]">—</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Immersion Curve + Output Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#141413]/10 pt-8">
            <div className="lg:col-span-7">
              <PerformanceCurveChart
                curves={immersionCurves}
                flowUnit="LPM"
                title="Immersion Pumps (COOLANT-05 / 1 / 2) — Head vs. Output"
              />
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                DISCHARGE TABLE (LPM)
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
                Output across 6–12 Mtrs. Total Head
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                  <thead>
                    <tr className="border-b border-[#141413]/20 text-[#5C5852]">
                      <th className="py-2.5 pr-2">Head</th>
                      <th className="py-2.5 pr-2">RPC-05</th>
                      <th className="py-2.5 pr-2">RPC-1</th>
                      <th className="py-2.5">RPC-2</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141413]/8">
                    {immersionHeads.map((h) => (
                      <tr key={h} className="hover:bg-white/80">
                        <td className="py-2.5 pr-2 font-medium">{h} m</td>
                        {IMMERSION_DATA.models.map((m) => {
                          const pt = m.points.find((p) => p.headMtrs === h);
                          return (
                            <td key={m.model} className="py-2.5 pr-2 text-[#10356B]">
                              {pt ? `${pt.flow}` : '—'}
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

          {/* Motor Dimension Blueprint & 12-Part Assembly List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#141413]/10 pt-8">
            <div className="lg:col-span-6 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                SECTIONAL DRAWING DIMENSIONS (MM)
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-1">
                Motor &amp; Column Dimensional Table
              </h3>
              <p className="font-mono text-[11px] text-[#10356B] mb-4">{IMMERSION_DATA.flangeNote}</p>
              <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#141413]/20 text-[#5C5852] uppercase text-[10px]">
                    <th className="py-2 pr-2">Dim</th>
                    <th className="py-2 pr-3 font-sans">Reference</th>
                    <th className="py-2 pr-2">0.5 H.P.</th>
                    <th className="py-2 pr-2">1 H.P.</th>
                    <th className="py-2">2 H.P.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/8">
                  {IMMERSION_DATA.motorDimensions.map((d) => (
                    <tr key={d.dim}>
                      <td className="py-2 pr-2 font-semibold text-[#9C7032]">{d.dim}</td>
                      <td className="py-2 pr-3 font-sans text-[#141413]">{d.label}</td>
                      <td className="py-2 pr-2">{d.hp05}</td>
                      <td className="py-2 pr-2">{d.hp1}</td>
                      <td className="py-2">{d.hp2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                12-ITEM SECTIONAL SCHEDULE
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
                Immersion Assembly Parts Index
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-xs text-[#141413]">
                {IMMERSION_DATA.partsList.map((part) => (
                  <li key={part} className="border-b border-[#141413]/8 pb-2">
                    {part}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: RH 37 */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-10 folio-sheet">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <SpecimenPlate
              src={RH37_DATA.image}
              alt={RH37_DATA.name}
              plateCode={RH37_DATA.code}
              caption={RH37_DATA.imageCaption}
              aspectClass="aspect-[3/4]"
              maxImgHeight="max-h-[320px]"
            />
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-[#141413]/10 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                {RH37_DATA.code} · {RH37_DATA.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mt-1">
                {RH37_DATA.name}
              </h2>
              <p className="font-mono text-xs text-[#10356B] mt-2">{RH37_DATA.electrical}</p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5852]">Rating</dt>
                <dd className="font-mono text-sm font-medium text-[#141413] mt-1">{RH37_DATA.power}</dd>
              </div>
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5852]">Pipe Size</dt>
                <dd className="font-mono text-sm font-medium text-[#141413] mt-1">{RH37_DATA.pipeSize}</dd>
              </div>
              <div className="rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5852]">Suction Lift</dt>
                <dd className="font-mono text-xs font-medium text-[#141413] mt-1">{RH37_DATA.suctionLift}</dd>
              </div>
            </dl>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                  Construction &amp; Metallurgy
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {RH37_DATA.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="font-mono text-[#9C7032]">—</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#5C5852] mt-3">{RH37_DATA.ambientNote}</p>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032] border-b border-[#141413]/10 pb-2 mb-3">
                  Applications
                </h3>
                <ul className="space-y-2 text-sm text-[#141413]">
                  {RH37_DATA.applications.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="font-mono text-[#10356B]">—</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#141413]/10 pt-8">
          <div className="lg:col-span-7">
            <PerformanceCurveChart
              curves={[RH37_DATA.curve]}
              flowUnit={RH37_DATA.flowUnit}
              title="RH 37 — Head (Mtrs.) vs. Output (M³/hr)"
            />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#141413]/10 bg-[#FAF8F3] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
              PERFORMANCE SCHEDULE
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#141413] mt-1 mb-4">
              RH 37 Output (M³/hr)
            </h3>
            <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
              <thead>
                <tr className="border-b border-[#141413]/20 text-[#5C5852]">
                  <th className="py-2.5 pr-4">Total Head (Mtrs.)</th>
                  <th className="py-2.5">Output (M³/hr)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141413]/8">
                {[...RH37_DATA.curve.points]
                  .sort((a, b) => b.headMtrs - a.headMtrs)
                  .map((p) => (
                    <tr key={p.headMtrs} className="hover:bg-white/80">
                      <td className="py-2.5 pr-4 font-medium text-[#141413]">{p.headMtrs} m</td>
                      <td className="py-2.5 text-[#10356B]">{p.flow} M³/hr</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
