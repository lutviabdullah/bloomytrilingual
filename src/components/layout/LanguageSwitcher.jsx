import { LANGUAGES, t } from '../../i18n/translations';

export default function LanguageSwitcher({
  lang = 'id',
  onChangeLanguage,
  variant = 'compact',
  idPrefix = 'lang-switch',
}) {
  if (variant === 'full') {
    return (
      <div
        role="group"
        aria-label={t(lang, 'langSwitcherLabel')}
        className="grid grid-cols-3 gap-1.5"
      >
        {LANGUAGES.map((item) => {
          const active = item.id === lang;
          return (
            <button
              key={item.id}
              id={`${idPrefix}-${item.id}`}
              type="button"
              lang={item.id}
              aria-pressed={active}
              onClick={() => onChangeLanguage?.(item.id)}
              className={`squish-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-2xl border-2 font-display text-xs font-bold transition ${
                active
                  ? 'bg-sakura-400 text-white border-sakura-500 shadow-sm'
                  : 'bg-white dark:bg-twilight-bg border-sakura-200/80 dark:border-twilight-border text-cocoa dark:text-twilight-text hover:border-sakura-300'
              }`}
            >
              <span>{item.flag}</span>
              <span>{item.nativeName}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t(lang, 'langSwitcherLabel')}
      className="inline-flex items-center p-0.5 rounded-full bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border shadow-sm shrink-0"
    >
      {LANGUAGES.map((item) => {
        const active = item.id === lang;
        return (
          <button
            key={item.id}
            id={`${idPrefix}-${item.id}`}
            type="button"
            lang={item.id}
            aria-label={item.nativeName}
            aria-pressed={active}
            onClick={() => onChangeLanguage?.(item.id)}
            className={`squish-btn px-2 py-1 rounded-full font-display text-[10.5px] font-bold transition leading-none whitespace-nowrap ${
              active
                ? 'bg-lavender-400 text-white shadow-sm'
                : 'text-cocoaSoft dark:text-twilight-muted hover:text-cocoa dark:hover:text-twilight-text'
            }`}
          >
            {item.code}
          </button>
        );
      })}
    </div>
  );
}
