import { useMemo, useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { COMPANY_INFO, MASTER_MODEL_INDEX } from '../../data/monographData';

interface FolioIndexColophonProps {
  onNavigate: (folioId: string) => void;
  onPrint: () => void;
}

export function FolioIndexColophon({ onNavigate, onPrint }: FolioIndexColophonProps) {
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MASTER_MODEL_INDEX;
    return MASTER_MODEL_INDEX.filter(
      (r) =>
        r.model.toLowerCase().includes(q) ||
        r.seriesType.toLowerCase().includes(q) ||
        r.powerOrRange.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="space-y-10">
      <header className="border-b border-[#141413]/10 pb-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9C7032]">
          FOLIO 10 · MASTER DIRECTORY &amp; COLOPHON
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#141413] mt-2">
          Complete Index &amp; Jodhpur Works
        </h1>
        <p className="font-sans text-base text-[#5C5852] mt-3 max-w-3xl leading-[1.7]">
          Cross-reference every documented pump series and turnkey system in this monograph, or contact Raj
          Pumps directly at the Heavy Industrial Area works in Jodhpur.
        </p>
      </header>

      {/* Master Quick-Reference Table */}
      <div className="rounded-2xl border border-[#141413]/10 bg-white/85 backdrop-blur-sm p-6 sm:p-10 space-y-6 folio-sheet">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#141413]/10 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
              COMPLETE CATALOGUE LEDGER
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">
              Verified Pump &amp; System Index
            </h2>
          </div>

          <div className="no-print w-full sm:w-72">
            <label htmlFor="index-filter" className="sr-only">
              Filter pump index
            </label>
            <input
              id="index-filter"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter model, type, or duty..."
              className="w-full rounded-lg border border-[#141413]/15 bg-[#FAF8F3] px-3.5 py-2.5 text-xs text-[#141413] placeholder:text-[#5C5852] focus:border-[#10356B] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#141413]/20 font-mono text-[10px] uppercase tracking-[0.15em] text-[#5C5852]">
                <th className="py-3 pr-4">Model / System</th>
                <th className="py-3 pr-4">Classification</th>
                <th className="py-3 pr-4">Rating / Config</th>
                <th className="py-3 pr-4">Delivery</th>
                <th className="py-3 pr-4">Head</th>
                <th className="py-3 no-print text-right">Plate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141413]/8">
              {filteredRows.map((row) => (
                <tr key={row.model} className="hover:bg-[#141413]/[0.025] transition-colors">
                  <td className="py-3 pr-4 font-semibold text-[#141413]">{row.model}</td>
                  <td className="py-3 pr-4 text-[#5C5852]">{row.seriesType}</td>
                  <td className="py-3 pr-4 font-mono text-[11px]">{row.powerOrRange}</td>
                  <td className="py-3 pr-4 font-mono tabular-nums text-[#10356B]">{row.maxDelivery}</td>
                  <td className="py-3 pr-4 font-mono tabular-nums text-[#141413]">{row.maxHead}</td>
                  <td className="py-3 no-print text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate(row.folioId)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#10356B] hover:underline cursor-pointer"
                    >
                      Open <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#5C5852]">
                    No verified models match “{query}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Jodhpur Colophon & Official Contact Details */}
      <div className="rounded-2xl bg-[#141413] text-[#FAF8F3] p-7 sm:p-12 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
              <img
                src={COMPANY_INFO.logo}
                alt="RAJ PUMPS — Simply the Best"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4B475]">
              WORKS &amp; REGISTERED OFFICE · {COMPANY_INFO.certification}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
              {COMPANY_INFO.brandCorporate}
            </h2>
            <p className="font-serif text-lg italic text-[#E8E2D4]">
              “{COMPANY_INFO.taglinePrimary}” — {COMPANY_INFO.taglineCorporate}
            </p>
            <p className="text-sm text-[#D8D0C0] leading-[1.7] max-w-md">
              {COMPANY_INFO.distinction}. Manufacturing more than {COMPANY_INFO.sizesCount} sizes and types
              of industrial, fire-fighting, water treatment, and domestic pumps.
            </p>

            <div className="no-print pt-3">
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8E2D4]/40 bg-white/5 text-[#FAF8F3] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] hover:bg-[#FAF8F3] hover:text-[#141413] transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Complete Monograph
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-10">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D4B475] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8D0C0]">Address</p>
                  <p className="text-sm text-[#FAF8F3] mt-1 leading-relaxed">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#D4B475] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8D0C0]">
                    Telephone &amp; Mobile
                  </p>
                  <ul className="font-mono text-xs text-[#FAF8F3] mt-1 space-y-1 tabular-nums">
                    {COMPANY_INFO.phones.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                    <li>Mob: {COMPANY_INFO.mobile}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-[#D4B475] mt-0.5 shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8D0C0]">
                  Electronic Mail
                </p>
                <ul className="font-mono text-xs text-[#FAF8F3] mt-1 space-y-1.5">
                  {COMPANY_INFO.emails.map((email) => (
                    <li key={email}>
                      <a
                        href={`mailto:${email}`}
                        className="underline decoration-[#D4B475]/40 underline-offset-4 hover:text-[#D4B475]"
                      >
                        {email}
                      </a>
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
