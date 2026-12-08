import { t } from '../../i18n/translations';

export default function UsageProgress({
  lang = 'id',
  label,
  icon,
  quota,
  tone = 'sakura',
  unit = '',
  compact = false,
}) {
  const effectiveTone = quota.isReached
    ? 'rose'
    : quota.isNearLimit
      ? 'amber'
      : tone;

  const valueText = quota.isUnlimited
    ? `${quota.used}${unit ? ` ${unit}` : ''} · ${t(lang, 'usageProgress.unlimitedSuffix')}`
    : `${quota.used} / ${quota.limit}${unit ? ` ${unit}` : ''}`;

  const statusTag = quota.isUnlimited
    ? t(lang, 'usageProgress.unlimitedSuffix')
    : quota.isReached
      ? t(lang, 'usageProgress.reachedTag')
      : t(lang, 'usageProgress.remainingTag', { remaining: quota.remaining });

  const badgeClass = quota.isReached
    ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300'
    : quota.isNearLimit
      ? 'bg-butter-200 dark:bg-amber-400/20 text-amber-700 dark:text-amber-300'
      : 'bg-oat dark:bg-twilight-soft text-cocoaSoft dark:text-twilight-muted';

  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-[11px] font-bold text-cocoa dark:text-twilight-text truncate">
          {icon ? `${icon} ` : ''}
          {label}
        </span>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10.5px] font-extrabold text-cocoaSoft dark:text-twilight-muted">
            {valueText}
          </span>
          {!compact && (
            <span className={`px-2 py-0.5 rounded-full font-display text-[9.5px] font-bold ${badgeClass}`}>
              {statusTag}
            </span>
          )}
        </div>
      </div>

      <progress
        value={quota.isUnlimited ? 1 : quota.used}
        max={quota.isUnlimited ? 1 : quota.limit}
        aria-label={`${label}: ${valueText}${quota.isReached ? ` ${t(lang, 'usageProgress.reachedAria')}` : ''}`}
        className={`bloom-progress bloom-progress--${effectiveTone}`}
      />
    </div>
  );
}
