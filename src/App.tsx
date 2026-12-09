import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  Gauge,
  Layers,
  List,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import { COMPANY_INFO, FOLIO_CHAPTERS } from './data/monographData';
import { FolioCover, FolioHeritage } from './components/folios/FolioCover';
import { FolioIndustrial } from './components/folios/FolioIndustrial';
import { FolioDatasheets } from './components/folios/FolioDatasheets';
import { FolioImmersionAndRH } from './components/folios/FolioImmersionAndRH';
import {
  FolioFireFighting,
  FolioPressurePumps,
  FolioROPlants,
  FolioTreatmentAndFilters,
} from './components/folios/FolioFireAndSystems';
import { FolioIndexColophon } from './components/folios/FolioIndexColophon';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

const TOP_NAV_IDS = ['cover', 'industrial', 'pressure', 'roplants', 'treatment'];

const MOBILE_APP_TABS = [
  { id: 'cover', label: 'Home', Icon: Compass },
  { id: 'industrial', label: 'Pumps', Icon: Gauge },
  { id: 'pressure', label: 'Boosters', Icon: Activity },
  { id: 'treatment', label: 'Softener', Icon: Droplets },
  { id: 'index', label: 'Index', Icon: List },
];

function getInitialFolio(): string {
  if (typeof window === 'undefined') return 'cover';
  const hashId = window.location.hash.replace(/^#/, '');
  const exists = FOLIO_CHAPTERS.some((c) => c.id === hashId);
  return exists ? hashId : 'cover';
}

export default function App() {
  const [activeId, setActiveId] = useState<string>(getInitialFolio);
  const [direction, setDirection] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'booklet' | 'continuous'>('booklet');
  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const activeIndex = FOLIO_CHAPTERS.findIndex((c) => c.id === activeId);
  const currentChapter = FOLIO_CHAPTERS[activeIndex] ?? FOLIO_CHAPTERS[0];

  const navigateTo = useCallback(
    (id: string) => {
      const nextIndex = FOLIO_CHAPTERS.findIndex((c) => c.id === id);
      if (nextIndex === -1) return;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveId(id);
      setTocOpen(false);

      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, '', `#${id}`);
      }

      if (viewMode === 'continuous') {
        const el = document.getElementById(`folio-${id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeIndex, viewMode]
  );

  useEffect(() => {
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (FOLIO_CHAPTERS.some((c) => c.id === id)) {
        setActiveId(id);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      navigateTo(FOLIO_CHAPTERS[activeIndex - 1].id);
    }
  }, [activeIndex, navigateTo]);

  const goNext = useCallback(() => {
    if (activeIndex < FOLIO_CHAPTERS.length - 1) {
      navigateTo(FOLIO_CHAPTERS[activeIndex + 1].id);
    }
  }, [activeIndex, navigateTo]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (viewMode !== 'booklet' || tocOpen) return;

      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, tocOpen, viewMode]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: 'Raj Pumps — Engineering & Product Monograph',
      text: 'Explore the Raj Pumps interactive catalogue, performance curves, and turnkey water systems (ISO 9001-2015 Certified).',
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or Web Share unavailable in iframe; fallback to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  }, []);

  const renderFolio = (id: string) => {
    switch (id) {
      case 'cover':
        return <FolioCover onNavigate={navigateTo} />;
      case 'heritage':
        return <FolioHeritage onNavigate={navigateTo} />;
      case 'industrial':
        return <FolioIndustrial />;
      case 'regenerative':
        return <FolioDatasheets />;
      case 'immersion':
        return <FolioImmersionAndRH />;
      case 'firefighting':
        return <FolioFireFighting />;
      case 'pressure':
        return <FolioPressurePumps />;
      case 'roplants':
        return <FolioROPlants />;
      case 'treatment':
        return <FolioTreatmentAndFilters />;
      case 'index':
        return <FolioIndexColophon onNavigate={navigateTo} onPrint={handlePrint} />;
      default:
        return <FolioCover onNavigate={navigateTo} />;
    }
  };

  const progressPct = ((activeIndex + 1) / FOLIO_CHAPTERS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#141413]">
      {/* 3-Zone Frosted Top Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#141413]/8 bg-[#FAF8F3]/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 h-15 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Official Raj Pumps Brand Wordmark on Crisp White Plaque */}
          <button
            type="button"
            onClick={() => navigateTo('cover')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="inline-flex items-center rounded-lg bg-white px-2.5 py-1 border border-[#141413]/12 shadow-sm">
              <img
                src={COMPANY_INFO.logo}
                alt="RAJ PUMPS — Simply the Best"
                fetchPriority="high"
                decoding="sync"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </span>
            <span className="hidden 2xl:inline font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032]">
              EST. 1966 · JODHPUR
            </span>
          </button>

          {/* Center: 5 Single-Line Chapter Links with Kinetic Underline */}
          <nav aria-label="Monograph chapters" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {TOP_NAV_IDS.map((navId) => {
              const ch = FOLIO_CHAPTERS.find((c) => c.id === navId);
              if (!ch) return null;
              const isActive = activeId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => navigateTo(ch.id)}
                  className={`relative whitespace-nowrap text-xs font-medium tracking-wide py-1.5 transition-colors cursor-pointer ${
                    isActive ? 'text-[#10356B]' : 'text-[#5C5852] hover:text-[#141413]'
                  }`}
                >
                  <span className="font-mono text-[10px] mr-1.5 opacity-65">{ch.folioNumber}</span>
                  {ch.navLabel}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#10356B]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Install App, Share, Contents & Print */}
          <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0">
            <PWAInstallButton />

            <button
              type="button"
              onClick={handleShare}
              title="Share booklet link"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#141413]/12 bg-white/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141413] hover:bg-white transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#10356B]" />
                  <span className="hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'booklet' ? 'continuous' : 'booklet'))}
              title={viewMode === 'booklet' ? 'Switch to continuous scroll view' : 'Switch to booklet spread view'}
              className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-[#141413]/12 bg-white/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141413] hover:bg-white transition-colors cursor-pointer"
            >
              {viewMode === 'booklet' ? (
                <>
                  <Layers className="h-3.5 w-3.5" />
                  All Folios
                </>
              ) : (
                <>
                  <BookOpen className="h-3.5 w-3.5" />
                  Spread Mode
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#141413]/12 bg-white/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141413] hover:bg-white transition-colors cursor-pointer"
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Contents</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              title="Save PDF / Print Monograph"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#141413] text-[#FAF8F3] px-3 sm:px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-[#10356B] transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden md:inline">PDF</span>
            </button>
          </div>
        </div>

        {/* Hairline Reading Progress */}
        {viewMode === 'booklet' && (
          <div className="h-[2px] w-full bg-[#141413]/6">
            <div
              className="h-full bg-[#10356B] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Reading Stage */}
      <main className="flex-1 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 py-6 sm:py-12 pb-28 md:pb-24 print:hidden">
        {viewMode === 'booklet' ? (
          <div className="space-y-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeId}
                custom={direction}
                initial={{ opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -20 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderFolio(activeId)}
              </motion.div>
            </AnimatePresence>

            {/* Editorial Folio Footer Pagination */}
            <nav
              aria-label="Folio spread pagination"
              className="border-t border-[#141413]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-[#141413]/15 bg-white/80 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#141413] transition-all hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                {activeIndex > 0
                  ? `Folio ${FOLIO_CHAPTERS[activeIndex - 1].folioNumber} · ${FOLIO_CHAPTERS[activeIndex - 1].navLabel}`
                  : 'Beginning of Monograph'}
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C5852] tabular-nums text-center">
                FOLIO {currentChapter.folioNumber} OF {String(FOLIO_CHAPTERS.length).padStart(2, '0')} ·{' '}
                {currentChapter.title.toUpperCase()}
              </p>

              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === FOLIO_CHAPTERS.length - 1}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#141413] text-[#FAF8F3] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.14em] transition-all hover:bg-[#10356B] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {activeIndex < FOLIO_CHAPTERS.length - 1
                  ? `Folio ${FOLIO_CHAPTERS[activeIndex + 1].folioNumber} · ${FOLIO_CHAPTERS[activeIndex + 1].navLabel}`
                  : 'End of Monograph'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </nav>
          </div>
        ) : (
          /* Continuous All-Folios Monograph View */
          <div className="space-y-20">
            {FOLIO_CHAPTERS.map((chapter) => (
              <div key={chapter.id} id={`folio-${chapter.id}`} className="scroll-mt-20">
                {renderFolio(chapter.id)}
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Desktop Floating Glassmorphic Folio Scrubber Dock */}
      {viewMode === 'booklet' && (
        <div className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center gap-3 rounded-full border border-[#141413]/12 bg-[#FAF8F3]/85 backdrop-blur-md px-3.5 py-1.5 shadow-[0_12px_32px_-8px_rgba(20,20,19,0.18)]">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous folio"
            className="p-1 text-[#141413] hover:text-[#10356B] disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {FOLIO_CHAPTERS.map((ch) => {
              const current = ch.id === activeId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => navigateTo(ch.id)}
                  title={`${ch.folioNumber} · ${ch.title}`}
                  aria-label={`Jump to Folio ${ch.folioNumber}: ${ch.title}`}
                  className={`h-1.5 transition-all cursor-pointer rounded-full ${
                    current ? 'w-6 bg-[#10356B]' : 'w-1.5 bg-[#141413]/20 hover:bg-[#141413]/45'
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-[10px] tracking-[0.14em] text-[#5C5852] tabular-nums pr-1">
            {currentChapter.folioNumber}/{String(FOLIO_CHAPTERS.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === FOLIO_CHAPTERS.length - 1}
            aria-label="Next folio"
            className="p-1 text-[#141413] hover:text-[#10356B] disabled:opacity-30 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Mobile Native-App Bottom Tab Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="no-print fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-[#141413]/10 bg-[#FAF8F3]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-15">
          {MOBILE_APP_TABS.map(({ id, label, Icon }) => {
            const isActive = activeId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateTo(id)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#10356B]' : 'text-[#5C5852]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-mono text-[10px] tracking-wide">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Offline Status Banner */}
      <OfflineIndicator />

      {/* Dedicated Full-Booklet Print Layout */}
      <div className="hidden print:block p-4 space-y-12">
        {FOLIO_CHAPTERS.map((chapter, idx) => (
          <div
            key={`print-${chapter.id}`}
            className={idx < FOLIO_CHAPTERS.length - 1 ? 'print-break-after' : ''}
          >
            {renderFolio(chapter.id)}
          </div>
        ))}
      </div>

      {/* Table of Contents Slide-Over Drawer */}
      <AnimatePresence>
        {tocOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 z-50 flex justify-end bg-[#141413]/50 backdrop-blur-sm"
            onClick={() => setTocOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Monograph Table of Contents"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="w-full max-w-md bg-[#FAF8F3] border-l border-[#141413]/10 h-full overflow-y-auto p-7 sm:p-9 flex flex-col justify-between shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-start justify-between border-b border-[#141413]/10 pb-5 mb-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7032]">
                      MONOGRAPH INDEX
                    </p>
                    <h2 className="font-serif text-3xl font-semibold text-[#141413] mt-1">
                      Table of Contents
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTocOpen(false)}
                    aria-label="Close Table of Contents"
                    className="rounded-lg border border-[#141413]/12 bg-white p-2 text-[#141413] hover:bg-[#F2EFE7] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="divide-y divide-[#141413]/8">
                  {FOLIO_CHAPTERS.map((ch) => {
                    const isCurrent = ch.id === activeId;
                    return (
                      <li key={ch.id}>
                        <button
                          type="button"
                          onClick={() => navigateTo(ch.id)}
                          className={`w-full text-left py-4 px-3.5 rounded-lg transition-colors flex items-start gap-4 cursor-pointer ${
                            isCurrent ? 'bg-[#10356B]/[0.06]' : 'hover:bg-white'
                          }`}
                        >
                          <span className="font-mono text-xs text-[#10356B] pt-1">
                            {ch.folioNumber}
                          </span>
                          <div className="flex-1">
                            <h3 className="font-serif text-xl font-semibold text-[#141413]">
                              {ch.title}
                            </h3>
                            <p className="text-xs text-[#5C5852] mt-0.5 leading-snug">{ch.subtitle}</p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-[#141413]/10 pt-5 mt-8 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-[0.14em] text-[#5C5852]">
                    Reading Mode
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewMode((m) => (m === 'booklet' ? 'continuous' : 'booklet'))}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#10356B] underline cursor-pointer"
                  >
                    {viewMode === 'booklet' ? 'Switch to All Folios' : 'Switch to Spread Mode'}
                  </button>
                </div>
                <p className="font-mono text-[10px] text-[#5C5852]">
                  {COMPANY_INFO.brandPrimary} · {COMPANY_INFO.certification} · {COMPANY_INFO.address}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
