export default function BloomSwitch({
  id,
  label,
  description,
  checked,
  disabled = false,
  lockedBadge,
  onChange,
  onLockedClick,
}) {
  const isLocked = Boolean(lockedBadge);

  return (
    <div
      className={`flex items-center justify-between gap-3 p-3 rounded-2xl border-2 transition ${
        isLocked
          ? 'bg-oat/80 dark:bg-twilight-bg/60 border-lavender-200/60 dark:border-twilight-border/70'
          : 'bg-white dark:bg-twilight-bg border-lavender-200/80 dark:border-twilight-border'
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <label
            htmlFor={id}
            className={`font-display text-xs font-bold text-cocoa dark:text-twilight-text ${
              isLocked || disabled ? 'opacity-75' : 'cursor-pointer'
            }`}
          >
            {label}
          </label>
          {lockedBadge && (
            <button
              type="button"
              onClick={onLockedClick}
              className="squish-btn px-2 py-0.5 rounded-full bg-sakura-100 dark:bg-sakura-400/20 text-[10px] font-display font-bold text-sakura-500 dark:text-sakura-300 border border-sakura-200 dark:border-sakura-400/40"
            >
              🔒 {lockedBadge}
            </button>
          )}
        </div>
        {description && (
          <p className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted mt-0.5 leading-snug">
            {description}
          </p>
        )}
      </div>

      <input
        id={id}
        type="checkbox"
        {...{ switch: '' }}
        role="switch"
        aria-checked={Boolean(checked)}
        aria-label={typeof label === 'string' ? label : undefined}
        checked={Boolean(checked)}
        disabled={disabled || isLocked}
        onChange={(e) => {
          if (isLocked) {
            onLockedClick?.();
            return;
          }
          onChange?.(e.target.checked);
        }}
        className="bloom-switch shrink-0"
      />
    </div>
  );
}
