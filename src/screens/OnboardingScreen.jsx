import {
  getFocusChips,
  getFocusLabel,
  getMoods,
  getSessionStyles,
  resolveFocusId,
  resolveSessionFmt,
} from '../data/bloomyData';
import { t } from '../i18n/translations';
import BloomyMascot from '../components/icons/BloomyMascot';
import MoodFace from '../components/icons/MoodFace';
import LanguageSwitcher from '../components/layout/LanguageSwitcher';

export default function OnboardingScreen({
  lang = 'id',
  onChangeLanguage,
  step,
  user,
  onNameChange,
  onSelectVibe,
  onSelectFocus,
  onSelectSessionStyle,
  onPrevStep,
  onNextStep,
  onSkip,
}) {
  const moods = getMoods(lang);
  const focusChips = getFocusChips(lang);
  const sessionStyles = getSessionStyles(lang);
  const selectedFocusId = resolveFocusId(user.focus);
  const selectedFmt = resolveSessionFmt(user.sessionStyle);

  return (
    <div className="screen-enter min-h-full flex flex-col justify-between px-5 pt-2 pb-6">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-all ${
                  i === step
                    ? 'w-7 bg-sakura-400'
                    : i < step
                      ? 'w-3 bg-matcha-400'
                      : 'w-2.5 bg-sakura-200 dark:bg-twilight-soft'
                }`}
              />
            ))}
          </div>

          <LanguageSwitcher
            lang={lang}
            onChangeLanguage={onChangeLanguage}
            variant="compact"
            idPrefix="ob-lang"
          />

          <button
            type="button"
            onClick={onSkip}
            className="font-display text-xs font-semibold text-cocoaSoft dark:text-twilight-muted hover:text-sakura-500 whitespace-nowrap"
          >
            {t(lang, 'onboarding.skip')}
          </button>
        </div>

        {step === 1 && (
          <>
            <div className="flex flex-col items-center text-center mb-4">
              <div className="animate-float mb-2">
                <BloomyMascot moodId={user.vibe} className="w-24 h-24" />
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-butter-200 dark:bg-twilight-soft text-[11px] font-display font-semibold text-cocoa dark:text-butter-200 mb-2">
                {t(lang, 'onboarding.step1Badge')}
              </span>
              <h1 className="font-display text-2xl font-bold leading-tight text-cocoa dark:text-twilight-text">
                {t(lang, 'onboarding.step1Title')}
              </h1>
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-1">
                {t(lang, 'onboarding.step1Subtitle')}
              </p>
            </div>

            <div className="bg-white dark:bg-twilight-card rounded-[26px] p-4 border-2 border-sakura-200/70 dark:border-twilight-border bloom-card space-y-4">
              <label className="block">
                <span className="font-display text-xs font-semibold text-cocoaSoft dark:text-twilight-muted">
                  {t(lang, 'onboarding.namePrompt')}
                </span>
                <input
                  id="obNameInput"
                  type="text"
                  value={user.name}
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder={t(lang, 'onboarding.namePlaceholder')}
                  className="mt-1.5 w-full px-4 py-2.5 rounded-2xl bg-oat dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-sm font-semibold focus:outline-none focus:border-sakura-400"
                />
              </label>

              <div>
                <span className="font-display text-xs font-semibold text-cocoaSoft dark:text-twilight-muted block mb-2">
                  {t(lang, 'onboarding.vibePrompt')}
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {moods.map((m) => {
                    const active = user.vibe === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onSelectVibe(m.id)}
                        className={`squish-btn flex flex-col items-center py-2 px-1 rounded-2xl border-2 transition ${
                          active
                            ? 'bg-sakura-100 dark:bg-sakura-400/25 border-sakura-400 scale-105'
                            : 'bg-oat dark:bg-twilight-bg border-transparent'
                        }`}
                      >
                        <MoodFace moodId={m.id} className="w-7 h-7" />
                        <span className="text-[9.5px] font-bold mt-1">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="text-center mb-4">
              <div className="inline-block animate-float mb-1">
                <BloomyMascot moodId="sunny" className="w-16 h-16" />
              </div>
              <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
                {t(lang, 'onboarding.step2Title')}
              </h1>
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-1">
                {t(lang, 'onboarding.step2Subtitle')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 justify-center py-2">
              {focusChips.map((c) => {
                const active = selectedFocusId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectFocus(c.id, c.filter)}
                    className={`squish-btn flex items-center gap-2 px-4 py-3 rounded-full border-2 font-display text-sm font-semibold transition ${
                      active
                        ? 'bg-sakura-400 text-white border-sakura-500 border-b-4 shadow-md'
                        : `${c.bg} text-cocoa dark:text-twilight-text border-white dark:border-twilight-border border-b-4`
                    }`}
                  >
                    <span className="text-base">{c.icon}</span>
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 p-3.5 rounded-[24px] bg-matcha-100/80 dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border text-center">
              <p className="text-xs font-bold text-cocoa dark:text-matcha-200">
                {t(lang, 'onboarding.step2HintPrefix')}{' '}
                <span className="underline">{getFocusLabel(user.focus, lang)}</span>.
              </p>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="text-center mb-4">
              <div className="inline-block animate-float mb-1">
                <BloomyMascot moodId="blooming" className="w-16 h-16" />
              </div>
              <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
                {t(lang, 'onboarding.step3Title')}
              </h1>
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-1">
                {t(lang, 'onboarding.step3Subtitle')}
              </p>
            </div>

            <div className="space-y-3">
              {sessionStyles.map((st) => {
                const active = selectedFmt === st.fmt;
                return (
                  <button
                    key={st.fmt}
                    type="button"
                    onClick={() => onSelectSessionStyle(st.fmt, st.fmt)}
                    className={`squish-btn w-full text-left p-4 rounded-[26px] border-2 border-b-4 flex items-center gap-3.5 transition ${
                      active
                        ? 'bg-lavender-400 text-white border-lavender-500 shadow-md'
                        : 'bg-white dark:bg-twilight-card border-sakura-200/80 dark:border-twilight-border'
                    }`}
                  >
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                        active ? 'bg-white/25' : st.bg
                      }`}
                    >
                      {st.icon}
                    </span>
                    <div className="flex-1">
                      <div className="font-display text-sm font-bold">{st.label}</div>
                      <div
                        className={`text-[11.5px] font-semibold ${
                          active ? 'text-lavender-50' : 'text-cocoaSoft dark:text-twilight-muted'
                        }`}
                      >
                        {st.desc}
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        active
                          ? 'bg-white text-lavender-500'
                          : 'bg-oat dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border'
                      }`}
                    >
                      {active ? '✓' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="pt-5 flex items-center gap-2.5">
        {step > 1 && (
          <button
            type="button"
            onClick={onPrevStep}
            className="squish-btn px-5 py-3.5 rounded-full bg-lavender-100 dark:bg-twilight-card border-2 border-b-4 border-lavender-200 dark:border-twilight-border font-display text-sm font-bold text-cocoa dark:text-twilight-text"
          >
            {t(lang, 'onboarding.back')}
          </button>
        )}
        <button
          type="button"
          onClick={onNextStep}
          className="squish-btn flex-1 py-3.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-sm font-bold shadow-md"
        >
          {step < 3 ? t(lang, 'onboarding.next') : t(lang, 'onboarding.finish')}
        </button>
      </div>
    </div>
  );
}
