import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#10356B] text-[#FAF8F3] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-[#141413] transition-colors cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#10356B]/25 bg-white/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#10356B] hover:bg-white transition-colors cursor-pointer"
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>Add App</span>
        </button>

        {showIOSGuide && (
          <div
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/60 p-4 backdrop-blur-sm"
            onClick={() => setShowIOSGuide(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Install Raj Pumps App on iOS"
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-[#141413]/12 bg-[#FAF8F3] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between border-b border-[#141413]/10 pb-3 mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7032]">
                    HOME SCREEN APP
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#141413]">
                    Install on iPhone / iPad
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="rounded-lg border border-[#141413]/12 bg-white p-1.5 text-[#141413] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-sm text-[#141413]">
                <li>1. Tap the <strong>Share</strong> icon in the Safari toolbar.</li>
                <li>2. Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                <li>3. Tap <strong>Add</strong> to launch Raj Pumps like a native app, even offline.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-lg bg-[#141413] text-[#FAF8F3] py-2.5 text-xs font-mono uppercase tracking-[0.14em] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
