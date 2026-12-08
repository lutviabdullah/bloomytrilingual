import {
  formatWeeklyReportText,
  getFocusLabel,
  getGuardianRelationLabel,
} from '../../data/bloomyData';
import { t } from '../../i18n/translations';

export default function WeeklyReportPreviewModal({
  lang = 'id',
  state,
  report,
  plan,
  usage,
  onSendDigest,
  onNotify,
  onClose,
  onOpenPlans,
}) {
  const primaryGuardian = state.sos?.contacts?.[0];
  const secondaryGuardian = state.sos?.contacts?.[1];
  const hideJournalText = state.parentMonitoring?.permissions?.hidePrivateJournalText ?? true;
  const shareHabits = state.parentMonitoring?.permissions?.shareHabitsAndEco ?? true;
  const deltaStr =
    report.deltaVsLastWeek >= 0
      ? t(lang, 'family.vsLastWeekPos', { delta: report.deltaVsLastWeek })
      : t(lang, 'family.vsLastWeekNeg', { delta: report.deltaVsLastWeek });

  const primaryRel = getGuardianRelationLabel(primaryGuardian?.relation || 'Ibu', lang);
  const recipientsLabel =
    plan.limits.multiGuardianAlert && secondaryGuardian
      ? `${primaryGuardian?.name || 'Ibu Sari'} & ${secondaryGuardian.name}`
      : `${primaryGuardian?.name || 'Ibu Sari'} (${primaryRel})`;

  const focusLabel = getFocusLabel(state.user?.focus, lang);

  const handleCopy = async () => {
    const text = formatWeeklyReportText(state, report, plan, usage, lang);
    try {
      await navigator.clipboard?.writeText(text);
      onNotify?.(t(lang, 'toasts.reportCopied'));
    } catch {
      onNotify?.(t(lang, 'toasts.reportReady'));
    }
  };

  const handleDownload = () => {
    const text = formatWeeklyReportText(state, report, plan, usage, lang);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${t(lang, 'weeklyReportModal.downloadFilenamePrefix')}-${(
      state.user?.name || 'nadia'
    ).toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify?.(t(lang, 'toasts.reportDownloaded'));
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-lavender-400/20 text-[10.5px] font-display font-bold text-lavender-500 dark:text-lavender-200">
            {t(lang, 'weeklyReportModal.badge')}
          </span>
          <h3
            id="weeklyReportModalTitle"
            className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-1"
          >
            {t(lang, 'weeklyReportModal.title', { name: state.user?.name || 'Nadia' })}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t(lang, 'weeklyReportModal.closeAria')}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs"
        >
          ✕
        </button>
      </div>

      {/* Summary Card */}
      <div className="p-4 rounded-[24px] bg-white dark:bg-twilight-bg border-2 border-lavender-200 dark:border-twilight-border space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-sakura-200/60 dark:border-twilight-border">
          <div>
            <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'weeklyReportModal.toLabel', { recipients: recipientsLabel })}
            </div>
            <div className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'weeklyReportModal.focusLabel', {
                focus: focusLabel,
                badge: plan.badge,
                planName: plan.name,
              })}
            </div>
          </div>
          <div className="text-right">
            <div className="font-display text-xl font-bold text-sakura-500 dark:text-sakura-300 leading-none">
              {report.wellbeingScore}/100
            </div>
            <div className="text-[10px] font-bold text-matcha-500 dark:text-matcha-300 mt-0.5">
              {deltaStr}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-2xl bg-sakura-50 dark:bg-twilight-card">
            <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'weeklyReportModal.moodAvgLabel')}
            </div>
            <div className="font-display font-bold text-cocoa dark:text-twilight-text mt-0.5">
              🌸 {report.moodAverage}/5 · {report.statusLabel}
            </div>
          </div>
          <div className="p-2.5 rounded-2xl bg-rose-50 dark:bg-twilight-card">
            <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'weeklyReportModal.sosSecurityLabel')}
            </div>
            <div className="font-display font-bold text-cocoa dark:text-twilight-text mt-0.5">
              {t(lang, 'weeklyReportModal.sosSummaryValue', {
                total: report.totalSosCount,
                active: report.activeSosCount,
              })}
            </div>
          </div>
          <div className="p-2.5 rounded-2xl bg-matcha-50 dark:bg-twilight-card">
            <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'weeklyReportModal.germasEduLabel')}
            </div>
            <div className="font-display font-bold text-cocoa dark:text-twilight-text mt-0.5">
              {shareHabits
                ? `🥗 ${report.questPct}% · 🎓 ${report.completedModulesCount}/${report.totalModulesCount}`
                : t(lang, 'weeklyReportModal.hiddenPrivacy')}
            </div>
          </div>
          <div className="p-2.5 rounded-2xl bg-lavender-50 dark:bg-twilight-card">
            <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'weeklyReportModal.quotaUsageLabel')}
            </div>
            <div className="font-display font-bold text-cocoa dark:text-twilight-text mt-0.5">
              {t(lang, 'weeklyReportModal.quotaSummary', {
                used: usage.sessions.used,
                limit: usage.sessions.isUnlimited ? '∞' : usage.sessions.limit,
                chat: usage.chatMessages.used,
              })}
            </div>
          </div>
        </div>

        <div className="px-3 py-2 rounded-2xl bg-butter-100/70 dark:bg-twilight-soft text-[11px] font-semibold text-cocoa dark:text-butter-200">
          {hideJournalText
            ? t(lang, 'weeklyReportModal.journalPrivateNote', {
                count: state.journalEntries.length,
              })
            : t(lang, 'weeklyReportModal.journalSharedNote', {
                count: state.journalEntries.length,
              })}
        </div>
      </div>

      {/* Export Quota + Action Buttons */}
      {usage.reportExports.isReached ? (
        <div className="p-3 rounded-2xl bg-butter-100 dark:bg-amber-500/15 border-2 border-butter-300 dark:border-amber-400/40 space-y-2">
          <p className="text-[11px] font-bold text-cocoa dark:text-butter-100">
            {t(lang, 'weeklyReportModal.exportReachedText', {
              used: usage.reportExports.used,
              limit: usage.reportExports.limit,
              planName: plan.name,
            })}
          </p>
          <button
            type="button"
            onClick={onOpenPlans}
            className="squish-btn px-3.5 py-1.5 rounded-full bg-sakura-400 text-white font-display text-[11px] font-bold"
          >
            {t(lang, 'weeklyReportModal.upgradeExportBtn')}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onSendDigest}
          className="squish-btn w-full py-3 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold shadow-sm"
        >
          {t(lang, 'weeklyReportModal.sendBtn', {
            status: usage.reportExports.isUnlimited
              ? t(lang, 'weeklyReportModal.unlimitedStatus')
              : t(lang, 'weeklyReportModal.remainingStatus', {
                  remaining: usage.reportExports.remaining,
                }),
          })}
        </button>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="squish-btn py-2.5 rounded-full bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-xs font-bold text-cocoa dark:text-twilight-text"
        >
          {t(lang, 'weeklyReportModal.copyBtn')}
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="squish-btn py-2.5 rounded-full bg-matcha-100 dark:bg-matcha-400/20 border-2 border-matcha-200 dark:border-matcha-400/40 font-display text-xs font-bold text-matcha-500 dark:text-matcha-200"
        >
          {t(lang, 'weeklyReportModal.downloadBtn')}
        </button>
      </div>
    </div>
  );
}
