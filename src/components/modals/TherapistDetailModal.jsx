import { PROFESSION_META } from '../../data/bloomyData';
import { t } from '../../i18n/translations';
import TherapistAvatar from '../icons/TherapistAvatar';

export default function TherapistDetailModal({ lang = 'id', therapist, onBook, onClose }) {
  const profMeta = PROFESSION_META[therapist.profession] || PROFESSION_META.Psikolog;

  return (
    <div>
      <div className="flex items-start justify-between mb-3 gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <TherapistAvatar avatar={therapist.avatar} className="w-16 h-16 shrink-0" />
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-display text-[10px] font-bold mb-1 ${profMeta.badgeClass}`}
            >
              {profMeta.icon} {therapist.professionLabel} · {therapist.strStatus}
            </span>
            <h3 className="font-display text-base font-bold leading-snug">{therapist.name}</h3>
            <p className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {therapist.credentials}
            </p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-butter-200 dark:bg-butter-300/25 text-[11px] font-display font-bold">
              {t(lang, 'therapistDetail.reviewsLabel', {
                rating: therapist.rating.toFixed(1),
                reviews: therapist.reviews,
              })}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs shrink-0"
        >
          ✕
        </button>
      </div>

      <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text mb-3">
        {therapist.bio}
      </p>

      <div className="p-3 rounded-2xl bg-oat dark:bg-twilight-bg border border-sakura-200/70 dark:border-twilight-border text-xs font-bold space-y-1 mb-4">
        <div>
          {t(lang, 'therapistDetail.langLabel', { langs: therapist.languages.join(', ') })}
        </div>
        <div>
          {t(lang, 'therapistDetail.nextLabel', { next: therapist.nextAvailable })}
        </div>
        <div>
          {t(lang, 'therapistDetail.rateLabel', { rate: therapist.rate })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onBook(therapist.id)}
        className="squish-btn w-full py-3 rounded-full bg-sakura-400 border-b-4 border-sakura-500 text-white font-display text-xs font-bold"
      >
        {t(lang, 'therapistDetail.bookBtn', { name: therapist.name.split(',')[0] })}
      </button>
    </div>
  );
}
