import { useEffect, useState } from 'react';
import { t } from '../../i18n/translations';

function formatClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}.${m}`;
}

export default function StatusBar({
  lang = 'id',
  onCycleLanguage,
  nightMode,
  onToggleNightMode,
  onExitFullscreen,
  showSos = false,
  hasActiveSos = false,
  onOpenSos,
}) {
  const [clock, setClock] = useState(formatClock);

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative z-30 flex items-center justify-between px-5 pt-3 pb-2 bg-oat/90 dark:bg-twilight-bg/90 backdrop-blur-md shrink-0 select-none">
      <div className="flex items-center gap-1.5 flex-1">
        <span className="text-[12px] font-extrabold tracking-tight text-cocoa dark:text-twilight-text">
          {clock}
        </span>
        <button
          id="statusBarLangBtn"
          type="button"
          onClick={onCycleLanguage}
          title={t(lang, 'statusBar.cycleLangTitle')}
          aria-label={t(lang, 'statusBar.cycleLangTitle')}
          className="squish-btn px-1.5 py-0.5 rounded-full bg-lavender-100 dark:bg-twilight-soft border border-lavender-200 dark:border-twilight-border text-[9.5px] font-display font-bold text-lavender-500 dark:text-lavender-200 leading-none"
        >
          {lang.toUpperCase()}
        </button>
        <button
          id="exitFullscreenBtn"
          type="button"
          onClick={onExitFullscreen}
          className="hidden items-center gap-1 px-2 py-0.5 rounded-full bg-sakura-100 dark:bg-twilight-soft text-[10px] font-display font-bold text-sakura-500 dark:text-sakura-300"
        >
          {t(lang, 'statusBar.exitFrame')}
        </button>
      </div>

      {/* Dynamic Island */}
      <div
        id="dynamicIsland"
        className="w-[92px] h-[24px] rounded-full bg-[#241A29] flex items-center justify-between px-2.5 shadow-inner transition-all shrink-0"
      >
        <span className="text-[10px] leading-none">{nightMode ? '🌙' : '🌸'}</span>
        <div className="w-2.5 h-2.5 rounded-full bg-[#3D2D47] ring-1 ring-lavender-300/30" />
      </div>

      {/* Quick SOS + Night Toggle + Battery */}
      <div className="flex items-center gap-1.5 text-cocoa dark:text-twilight-text flex-1 justify-end">
        {showSos && (
          <button
            id="statusBarSosBtn"
            type="button"
            aria-label={t(lang, 'statusBar.sosAria')}
            onClick={onOpenSos}
            className={`squish-btn px-2 py-0.5 rounded-full font-display text-[10px] font-bold tracking-wide transition ${
              hasActiveSos
                ? 'bg-rose-500 text-white sos-pulse'
                : 'bg-rose-100 dark:bg-rose-500/25 text-rose-600 dark:text-rose-200 border border-rose-300/80 dark:border-rose-400/40'
            }`}
          >
            SOS
          </button>
        )}
        <button
          id="inAppThemeBtn"
          type="button"
          aria-label={t(lang, 'statusBar.nightAria')}
          onClick={onToggleNightMode}
          className="text-xs leading-none p-1 rounded-full hover:bg-sakura-100 dark:hover:bg-twilight-soft transition"
        >
          {nightMode ? '☀️' : '🌙'}
        </button>
        <div className="w-5 h-2.5 rounded-full border-[1.5px] border-current p-[1.5px] flex items-center">
          <div className="w-full h-full bg-matcha-400 rounded-full" />
        </div>
      </div>
    </div>
  );
}
