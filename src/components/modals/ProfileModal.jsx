import { useState } from 'react';
import { getFocusChips, resolveFocusId } from '../../data/bloomyData';
import { t } from '../../i18n/translations';
import LanguageSwitcher from '../layout/LanguageSwitcher';

export default function ProfileModal({
  lang = 'id',
  onChangeLanguage,
  user,
  nightMode,
  plan,
  onToggleNightMode,
  onSaveProfile,
  onOpenFamily,
  onRevisitOnboarding,
  onResetApp,
  onClose,
}) {
  const focusChips = getFocusChips(lang);
  const [name, setName] = useState(user.name || '');
  const [focusId, setFocusId] = useState(resolveFocusId(user.focus));

  const handleSave = () => {
    onSaveProfile({
      name: name.trim() || 'Nadia',
      focus: focusId,
    });
    onClose();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-bold text-cocoa dark:text-twilight-text">
          {t(lang, 'profileModal.title')}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-bold text-xs"
        >
          ✕
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <span className="font-display text-xs font-bold text-cocoaSoft dark:text-twilight-muted block mb-1.5">
            {t(lang, 'profileModal.languageLabel')}
          </span>
          <LanguageSwitcher
            lang={lang}
            onChangeLanguage={onChangeLanguage}
            variant="full"
            idPrefix="profile-lang"
          />
        </div>

        <label className="block">
          <span className="font-display text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            {t(lang, 'profileModal.nameLabel')}
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full px-3.5 py-2 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-sm font-semibold focus:outline-none focus:border-sakura-400"
          />
        </label>

        <label className="block">
          <span className="font-display text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            {t(lang, 'profileModal.focusLabel')}
          </span>
          <select
            value={focusId}
            onChange={(e) => setFocusId(e.target.value)}
            className="mt-1 w-full px-3.5 py-2 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-sm font-semibold focus:outline-none focus:border-sakura-400"
          >
            {focusChips.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-lavender-200 dark:border-twilight-border">
          <span className="font-display text-xs font-bold">
            {t(lang, 'profileModal.nightModeLabel')}
          </span>
          <button
            type="button"
            onClick={onToggleNightMode}
            className={`squish-btn px-3 py-1 rounded-full font-display text-xs font-bold ${
              nightMode ? 'bg-lavender-400 text-white' : 'bg-butter-200 text-cocoa'
            }`}
          >
            {nightMode ? t(lang, 'profileModal.nightActive') : t(lang, 'profileModal.nightOff')}
          </button>
        </div>

        {plan && onOpenFamily && (
          <div className="p-3 rounded-2xl bg-lavender-50 dark:bg-twilight-bg border-2 border-lavender-200 dark:border-twilight-border flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                {plan.badge} {plan.name}
              </div>
              <div className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'profileModal.familySubtext')}
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenFamily}
              className="squish-btn px-3 py-1.5 rounded-full bg-lavender-400 text-white font-display text-[11px] font-bold shrink-0"
            >
              {t(lang, 'profileModal.openBtn')}
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          className="squish-btn w-full py-3 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold"
        >
          {t(lang, 'profileModal.saveBtn')}
        </button>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onRevisitOnboarding}
            className="squish-btn py-2.5 rounded-full bg-lavender-100 dark:bg-twilight-soft font-display text-xs font-bold text-cocoa dark:text-twilight-text"
          >
            {t(lang, 'profileModal.revisitOnboarding')}
          </button>
          <button
            type="button"
            onClick={onResetApp}
            className="squish-btn py-2.5 rounded-full bg-sakura-50 dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border font-display text-xs font-bold text-sakura-500"
          >
            {t(lang, 'profileModal.resetData')}
          </button>
        </div>
      </div>
    </div>
  );
}
