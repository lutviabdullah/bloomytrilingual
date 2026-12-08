import { useState } from 'react';
import { QUEST_ICONS } from '../../data/bloomyData';
import { t } from '../../i18n/translations';
import { isImeComposing } from '../../utils/ime';

export default function AddQuestModal({
  lang = 'id',
  questQuota,
  planName,
  onOpenPlans,
  onAddQuest,
  onNotify,
  onClose,
}) {
  const [pickedIcon, setPickedIcon] = useState(QUEST_ICONS[0]);
  const [label, setLabel] = useState('');

  const submitQuest = () => {
    if (questQuota?.isReached) {
      onNotify?.(t(lang, 'toasts.questQuotaModal', { planName }));
      return;
    }
    const clean = label.trim();
    if (!clean) {
      onNotify(t(lang, 'toasts.emptyQuest'));
      return;
    }
    onAddQuest({ icon: pickedIcon, label: clean });
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitQuest();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-lg font-bold">{t(lang, 'addQuestModal.title')}</h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs"
        >
          ✕
        </button>
      </div>

      {questQuota && (
        <div className="mb-3 px-3 py-1.5 rounded-2xl bg-matcha-50 dark:bg-twilight-bg border border-matcha-200 dark:border-twilight-border flex items-center justify-between text-[11px] font-bold">
          <span className="text-cocoaSoft dark:text-twilight-muted">
            {t(lang, 'addQuestModal.quotaLabel', { planName: planName || '' })}
          </span>
          <span className="font-display text-matcha-500 dark:text-matcha-300">
            {questQuota.isUnlimited
              ? t(lang, 'addQuestModal.quotaUnlimited', { used: questQuota.used })
              : t(lang, 'addQuestModal.quotaLimited', {
                  used: questQuota.used,
                  limit: questQuota.limit,
                })}
          </span>
        </div>
      )}

      {questQuota?.isReached ? (
        <div className="p-3.5 rounded-2xl bg-butter-100 dark:bg-amber-500/15 border-2 border-butter-300 dark:border-amber-400/40 text-center space-y-2.5">
          <p className="text-xs font-bold text-cocoa dark:text-butter-100">
            {t(lang, 'addQuestModal.quotaReachedText', {
              limit: questQuota.limit,
              planName,
            })}
          </p>
          <button
            type="button"
            onClick={onOpenPlans}
            className="squish-btn w-full py-2.5 rounded-full bg-sakura-400 border-b-4 border-sakura-500 text-white font-display text-xs font-bold"
          >
            {t(lang, 'addQuestModal.upgradeBtn')}
          </button>
        </div>
      ) : (
        <>
          <div className="flex gap-2 mb-3">
            {QUEST_ICONS.map((ic) => (
              <button
                key={ic}
                type="button"
                onClick={() => setPickedIcon(ic)}
                className={`squish-btn w-9 h-9 rounded-2xl border-2 text-base flex items-center justify-center ${
                  pickedIcon === ic
                    ? 'bg-matcha-100 border-matcha-400 scale-105'
                    : 'bg-white dark:bg-twilight-bg border-sakura-200 dark:border-twilight-border'
                }`}
              >
                {ic}
              </button>
            ))}
          </div>

          <input
            type="text"
            maxLength={48}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (isImeComposing(e)) return;
                submitQuest();
              }
            }}
            placeholder={t(lang, 'addQuestModal.placeholder')}
            className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-matcha-200 dark:border-twilight-border text-xs font-bold focus:outline-none focus:border-matcha-400 mb-4"
            autoFocus
          />

          <button
            type="submit"
            className="squish-btn w-full py-3 rounded-full bg-matcha-400 border-b-4 border-matcha-500 text-white font-display text-xs font-bold"
          >
            {t(lang, 'addQuestModal.submitBtn')}
          </button>
        </>
      )}
    </form>
  );
}
