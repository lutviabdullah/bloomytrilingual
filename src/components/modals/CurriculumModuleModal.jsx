import { useState } from 'react';
import { t } from '../../i18n/translations';

export default function CurriculumModuleModal({
  lang = 'id',
  module,
  isCompleted,
  onCompleteModule,
  onAddDailyAction,
  onClose,
}) {
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [checked, setChecked] = useState(false);

  if (!module) return null;

  const isCorrect = checked && selectedOpt === module.quiz.correctIdx;

  const handleSelectOption = (idx) => {
    setSelectedOpt(idx);
    setChecked(true);
    if (idx === module.quiz.correctIdx && !isCompleted) {
      onCompleteModule(module.id);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-display font-bold ${
                module.track === 'kemenkes'
                  ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200'
                  : 'bg-lavender-100 dark:bg-lavender-400/20 text-lavender-500 dark:text-lavender-200'
              }`}
            >
              {module.badge}
            </span>
            <span className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
              ⏱️ {module.duration}
            </span>
          </div>
          <h3
            id="curriculumModalTitle"
            className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-1 leading-snug"
          >
            {module.icon} {module.title}
          </h3>
          <p className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted mt-0.5">
            {module.source}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t(lang, 'curriculum.closeAria')}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs shrink-0"
        >
          ✕
        </button>
      </div>

      {/* Summary */}
      <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text">
        {module.summary}
      </p>

      {/* Key Takeaways */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-twilight-bg border border-sakura-200/80 dark:border-twilight-border space-y-2">
        <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
          {t(lang, 'curriculum.keyPointsHeading')}
        </div>
        <ul className="space-y-1.5">
          {module.keyPoints.map((point, idx) => (
            <li
              key={idx}
              className="text-[11.5px] font-semibold leading-relaxed text-cocoaSoft dark:text-twilight-muted flex items-start gap-2"
            >
              <span className="text-sakura-500 font-bold shrink-0">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Real Daily Action -> Home Quest */}
      <div className="p-3.5 rounded-2xl bg-matcha-50 dark:bg-twilight-bg border-2 border-matcha-200 dark:border-twilight-border space-y-2">
        <div className="font-display text-xs font-bold text-matcha-500 dark:text-matcha-300">
          {t(lang, 'curriculum.dailyActionHeading')}
        </div>
        <p className="text-xs font-bold text-cocoa dark:text-twilight-text">
          {module.dailyActionIcon} {module.dailyActionLabel}
        </p>
        <button
          type="button"
          onClick={() =>
            onAddDailyAction({
              icon: module.dailyActionIcon,
              label: module.dailyActionLabel,
            })
          }
          className="squish-btn w-full py-2 rounded-full bg-matcha-400 hover:bg-matcha-500 border-b-2 border-matcha-500 text-white font-display text-[11px] font-bold"
        >
          {t(lang, 'curriculum.addDailyActionBtn')}
        </button>
      </div>

      {/* Quick Understanding Quiz */}
      <div className="p-3.5 rounded-2xl bg-lavender-50 dark:bg-twilight-bg border-2 border-lavender-200 dark:border-twilight-border space-y-2">
        <div className="font-display text-xs font-bold text-lavender-500 dark:text-lavender-200">
          {t(lang, 'curriculum.quizHeading')}
        </div>
        <p className="text-xs font-bold text-cocoa dark:text-twilight-text leading-snug">
          {module.quiz.question}
        </p>
        <div className="space-y-1.5">
          {module.quiz.options.map((opt, idx) => {
            const isPicked = selectedOpt === idx;
            const isAnswer = idx === module.quiz.correctIdx;
            let optStyle =
              'bg-white dark:bg-twilight-card border-lavender-200/80 dark:border-twilight-border text-cocoa dark:text-twilight-text';
            if (checked && isPicked) {
              optStyle = isAnswer
                ? 'bg-matcha-100 dark:bg-matcha-400/25 border-matcha-400 text-cocoa dark:text-matcha-100'
                : 'bg-rose-50 dark:bg-rose-500/20 border-rose-300 text-rose-600 dark:text-rose-200';
            }
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`squish-btn w-full text-left px-3 py-2 rounded-xl border-2 text-[11.5px] font-semibold transition ${optStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {checked && (
          <div
            className={`p-2.5 rounded-xl text-[11px] font-semibold leading-snug ${
              isCorrect
                ? 'bg-matcha-100/80 dark:bg-matcha-400/20 text-cocoa dark:text-matcha-200'
                : 'bg-butter-100 dark:bg-amber-400/15 text-cocoa dark:text-butter-200'
            }`}
          >
            {isCorrect ? module.quiz.explanation : t(lang, 'curriculum.wrongAnswer')}
          </div>
        )}
      </div>

      {/* Footer */}
      {isCompleted ? (
        <button
          type="button"
          onClick={onClose}
          className="squish-btn w-full py-3 rounded-full bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200 font-display text-xs font-bold"
        >
          {t(lang, 'curriculum.completedCloseBtn')}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            onCompleteModule(module.id);
            onClose();
          }}
          className="squish-btn w-full py-3 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold"
        >
          {t(lang, 'curriculum.markCompleteBtn')}
        </button>
      )}
    </div>
  );
}
