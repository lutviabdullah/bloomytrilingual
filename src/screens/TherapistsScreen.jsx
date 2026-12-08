import {
  PROFESSION_FILTERS,
  PROFESSION_META,
  getProfessionLabel,
  getTherapists,
} from '../data/bloomyData';
import { t } from '../i18n/translations';
import BloomyMascot from '../components/icons/BloomyMascot';
import TherapistAvatar from '../components/icons/TherapistAvatar';

export default function TherapistsScreen({
  lang = 'id',
  search,
  filter,
  favorites,
  onSearchChange,
  onFilterChange,
  onClearFilters,
  onToggleFavorite,
  onOpenDetail,
  onOpenChat,
  onBookTherapist,
}) {
  const therapists = getTherapists(lang);
  const q = search.trim().toLowerCase();
  const list = therapists.filter((item) => {
    const okCat =
      filter === 'Semua' ||
      (filter === 'Tersimpan' && favorites.includes(item.id)) ||
      item.profession === filter ||
      item.specialties.includes(filter);
    const okQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.profession.toLowerCase().includes(q) ||
      item.professionLabel.toLowerCase().includes(q) ||
      item.credentials.toLowerCase().includes(q) ||
      item.bio.toLowerCase().includes(q) ||
      item.specialties.some((s) => s.toLowerCase().includes(q));
    return okCat && okQ;
  });

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      <div className="px-1">
        <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
          {t(lang, 'therapists.title')}
        </h1>
        <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
          {t(lang, 'therapists.subtitle')}
        </p>
      </div>

      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm pointer-events-none">
          🔍
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t(lang, 'therapists.searchPlaceholder')}
          className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border text-xs font-bold focus:outline-none focus:border-sakura-400"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll pb-0.5">
        {PROFESSION_FILTERS.map((f) => {
          const active = filter === f;
          const meta = PROFESSION_META[f];
          const label = getProfessionLabel(f, lang);
          return (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange(f)}
              className={`squish-btn px-3 py-1.5 rounded-full font-display text-xs font-bold whitespace-nowrap border-2 transition ${
                active
                  ? 'bg-matcha-400 text-white border-matcha-500 shadow-sm'
                  : 'bg-white dark:bg-twilight-card border-matcha-200/80 dark:border-twilight-border text-cocoa dark:text-twilight-text'
              }`}
            >
              {f === 'Tersimpan'
                ? `❤️ ${label}`
                : meta
                  ? `${meta.icon} ${label}`
                  : label}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {list.length === 0 ? (
          <div className="p-6 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border text-center bloom-card">
            <div className="flex justify-center mb-2">
              <BloomyMascot moodId="cloudy" className="w-14 h-14" />
            </div>
            <p className="font-display text-sm font-bold">{t(lang, 'therapists.emptyTitle')}</p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-2 font-display text-xs font-bold text-sakura-500 underline"
            >
              {t(lang, 'therapists.showAll')}
            </button>
          </div>
        ) : (
          list.map((item) => {
            const isFav = favorites.includes(item.id);
            const profMeta = PROFESSION_META[item.profession] || PROFESSION_META.Psikolog;
            return (
              <article
                key={item.id}
                className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200/75 dark:border-twilight-border bloom-card bloom-card-interactive space-y-3"
              >
                <div className="flex items-start gap-3">
                  <TherapistAvatar avatar={item.avatar} className="w-14 h-14 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(item)}
                        className="font-display text-sm font-bold text-cocoa dark:text-twilight-text leading-snug hover:text-sakura-500 text-left"
                      >
                        {item.name}
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="px-2 py-0.5 rounded-full bg-butter-200 dark:bg-butter-300/25 text-[11px] font-display font-bold text-cocoa dark:text-butter-200">
                          ★ {item.rating.toFixed(1)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(item.id)}
                          className="squish-btn w-7 h-7 rounded-full bg-sakura-50 dark:bg-twilight-soft flex items-center justify-center text-xs"
                          title={t(lang, 'therapists.saveTitle')}
                        >
                          {isFav ? '❤️' : '🤍'}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-display text-[10px] font-bold ${profMeta.badgeClass}`}
                      >
                        {profMeta.icon} {item.professionLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-matcha-100 dark:bg-matcha-400/20 text-[10px] font-display font-bold text-matcha-500 dark:text-matcha-200">
                        ✓ {item.strStatus}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted mt-1">
                      {item.credentials} · {item.rate}
                      {t(lang, 'therapists.perSession')}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-oat dark:bg-twilight-bg border border-matcha-200/70 dark:border-twilight-border text-[10.5px] font-display font-bold text-matcha-500 dark:text-matcha-200">
                      🌱 {item.nextAvailable}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-semibold leading-relaxed text-cocoaSoft dark:text-twilight-muted">
                  {item.bio}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.specialties.map((sp) => (
                    <span
                      key={sp}
                      className="px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10.5px] font-display font-semibold text-cocoa dark:text-lavender-200"
                    >
                      {sp}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenChat(item)}
                    className="squish-btn py-2.5 rounded-full bg-lavender-100 dark:bg-twilight-soft border-b-4 border-lavender-200 dark:border-twilight-border text-cocoa dark:text-twilight-text font-display text-xs font-bold"
                  >
                    {t(lang, 'therapists.quickChat')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookTherapist(item.id)}
                    className="squish-btn py-2.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold shadow-sm"
                  >
                    {t(lang, 'therapists.bookBtn')}
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
