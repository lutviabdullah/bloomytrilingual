import { useCallback, useEffect, useState } from 'react';
import {
  getEmergencyHotlines,
  getGuardianRelationLabel,
  getSosEventDisplay,
  getSosReasons,
} from '../../data/bloomyData';
import { t } from '../../i18n/translations';
import { playSoftChime } from '../../utils/audio';

export default function SosModal({
  lang = 'id',
  sos,
  permissions,
  plan,
  sosQuota,
  userName,
  onTriggerSos,
  onResolveSos,
  onOpenBreathing,
  onOpenPriorityChat,
  onOpenPlans,
  onNotify,
  onClose,
  onCountdownChange,
}) {
  const sosReasons = getSosReasons(lang);
  const emergencyHotlines = getEmergencyHotlines(lang);
  const rawActiveSos = (sos?.events || []).find((ev) => ev.status === 'active') || null;
  const activeSos = rawActiveSos ? getSosEventDisplay(rawActiveSos, lang) : null;

  const [reasonId, setReasonId] = useState(sosReasons[0].id);
  const [note, setNote] = useState('');
  const [shareLocation, setShareLocation] = useState(sos?.shareSafeLocation ?? true);
  const [countdown, setCountdown] = useState(null);

  const primaryGuardian = sos?.contacts?.[0];
  const secondaryGuardian = sos?.contacts?.[1];

  const dispatchSosNow = useCallback(() => {
    const currentReasons = getSosReasons(lang);
    const selectedReason =
      currentReasons.find((r) => r.id === reasonId) || currentReasons[0];
    setCountdown(null);
    onCountdownChange?.(false);
    onTriggerSos({
      reasonId: selectedReason.id,
      reasonLabel: selectedReason.label,
      severity: selectedReason.severity,
      note: note.trim(),
      shareLocation,
    });
    setNote('');
  }, [lang, reasonId, note, shareLocation, onCountdownChange, onTriggerSos]);

  useEffect(() => {
    onCountdownChange?.(countdown !== null);
    return () => {
      onCountdownChange?.(false);
    };
  }, [countdown, onCountdownChange]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      dispatchSosNow();
      return;
    }
    const id = setTimeout(() => {
      playSoftChime(440, true);
      setCountdown((prev) => (prev === null ? null : prev - 1));
    }, 1000);
    return () => clearTimeout(id);
  }, [countdown, dispatchSosNow]);

  const handleStartCountdown = () => {
    if (sosQuota?.isReached) {
      onNotify?.(t(lang, 'toasts.sosQuotaModal'));
      return;
    }
    playSoftChime(528, true);
    setCountdown(3);
  };

  const handleCancelCountdown = () => {
    setCountdown(null);
    onCountdownChange?.(false);
    onNotify?.(t(lang, 'toasts.sosCancelled'));
  };

  const handleCopyHotline = async (hotline) => {
    try {
      await navigator.clipboard?.writeText(hotline.number);
      onNotify?.(
        t(lang, 'toasts.hotlineCopied', {
          name: hotline.name,
          number: hotline.number,
        })
      );
    } catch {
      onNotify?.(`${hotline.name}: ${hotline.number}`);
    }
  };

  const willNotifyPrimary = permissions?.autoNotifyParentOnSos ?? true;
  const willNotifySecondary =
    Boolean(secondaryGuardian) && Boolean(plan?.limits?.multiGuardianAlert);
  const willNotifyTherapist =
    Boolean(plan?.limits?.therapistSosEscalation) &&
    Boolean(permissions?.escalateSosToTherapist);

  const primaryRel = getGuardianRelationLabel(primaryGuardian?.relation || 'Ibu', lang);
  const secondaryRel = secondaryGuardian
    ? getGuardianRelationLabel(secondaryGuardian.relation, lang)
    : '';

  return (
    <div className="space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-500/20 text-[10.5px] font-display font-bold text-rose-600 dark:text-rose-300">
            {t(lang, 'sosModal.badge')}
          </span>
          <h3
            id="sosModalTitle"
            className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-1"
          >
            {activeSos
              ? t(lang, 'sosModal.titleActive')
              : t(lang, 'sosModal.titleDefault', { name: userName || 'Nadia' })}
          </h3>
        </div>
        <button
          type="button"
          disabled={countdown !== null}
          onClick={onClose}
          aria-label={t(lang, 'sosModal.closeAria')}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-bold text-xs disabled:opacity-40"
        >
          ✕
        </button>
      </div>

      {/* Active SOS Status */}
      {activeSos ? (
        <div className="p-4 rounded-[24px] bg-rose-50 dark:bg-rose-500/15 border-2 border-rose-300 dark:border-rose-400/50 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-rose-600 dark:text-rose-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              {t(lang, 'sosModal.sentAt', { time: activeSos.timestamp })}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white dark:bg-twilight-card text-[10px] font-display font-bold text-cocoa dark:text-twilight-text">
              {activeSos.planAtTime}
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-white/90 dark:bg-twilight-card border border-rose-200 dark:border-twilight-border space-y-1.5">
            <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
              {activeSos.reasonLabel}
            </div>
            {activeSos.note && (
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted">
                “{activeSos.note}”
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(activeSos.notifiedTargets || []).map((target) => (
                <span
                  key={target}
                  className="px-2 py-0.5 rounded-full bg-matcha-100 dark:bg-matcha-400/20 text-[10px] font-display font-bold text-matcha-500 dark:text-matcha-300"
                >
                  ✓ {target}
                </span>
              ))}
              <span className="px-2 py-0.5 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10px] font-display font-bold text-cocoa dark:text-lavender-200">
                {activeSos.locationShared
                  ? t(lang, 'sosModal.locShared')
                  : t(lang, 'sosModal.locPrivate')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onOpenBreathing}
              className="squish-btn py-2.5 px-3 rounded-full bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border font-display text-xs font-bold text-cocoa dark:text-twilight-text"
            >
              {t(lang, 'sosModal.breatheShort')}
            </button>
            <button
              type="button"
              onClick={onOpenPriorityChat}
              className="squish-btn py-2.5 px-3 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold"
            >
              {t(lang, 'sosModal.priorityChatBtn')}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onResolveSos(activeSos.id)}
            className="squish-btn w-full py-3 rounded-full bg-matcha-400 hover:bg-matcha-500 border-b-4 border-matcha-500 text-white font-display text-xs font-bold shadow-sm"
          >
            {t(lang, 'sosModal.resolveBtn')}
          </button>
        </div>
      ) : countdown !== null ? (
        /* Safe 3-Second Countdown */
        <div className="p-5 rounded-[26px] bg-rose-50 dark:bg-rose-500/15 border-2 border-rose-300 dark:border-rose-400/50 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-rose-500 text-white font-display text-3xl font-bold flex items-center justify-center shadow-lg sos-pulse">
            {countdown}
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'sosModal.countdownHeading')}
            </h4>
            <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-0.5">
              {t(lang, 'sosModal.countdownHint')}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleCancelCountdown}
              className="squish-btn py-2.5 rounded-full bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border font-display text-xs font-bold text-cocoa dark:text-twilight-text"
            >
              {t(lang, 'sosModal.cancelBtn')}
            </button>
            <button
              type="button"
              onClick={dispatchSosNow}
              className="squish-btn py-2.5 rounded-full bg-rose-500 border-b-4 border-rose-600 text-white font-display text-xs font-bold"
            >
              {t(lang, 'sosModal.sendNowBtn')}
            </button>
          </div>
        </div>
      ) : (
        /* New SOS Dispatch Form */
        <div className="space-y-3">
          {/* Plan Quota Info */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border">
            <span className="font-display text-[11px] font-bold text-cocoa dark:text-twilight-text">
              {plan?.badge} ·{' '}
              {sosQuota?.isUnlimited
                ? t(lang, 'sosModal.quotaUnlimited')
                : t(lang, 'sosModal.quotaUsed', {
                    used: sosQuota?.used,
                    limit: sosQuota?.limit,
                  })}
            </span>
            <button
              type="button"
              onClick={onOpenPlans}
              className="font-display text-[10.5px] font-bold text-sakura-500 dark:text-sakura-300 hover:underline shrink-0"
            >
              {t(lang, 'sosModal.planInfoBtn')}
            </button>
          </div>

          {sosQuota?.isReached && (
            <div className="p-3 rounded-2xl bg-butter-100 dark:bg-amber-500/15 border-2 border-butter-300 dark:border-amber-400/40 space-y-2">
              <p className="text-[11px] font-bold text-cocoa dark:text-butter-100 leading-snug">
                {t(lang, 'sosModal.quotaReachedNotice', {
                  used: sosQuota.used,
                  limit: sosQuota.limit,
                  planName: plan?.name || '',
                })}
              </p>
              <button
                type="button"
                onClick={onOpenPlans}
                className="squish-btn px-3.5 py-1.5 rounded-full bg-sakura-400 text-white font-display text-[11px] font-bold"
              >
                {t(lang, 'sosModal.upgradeBtn')}
              </button>
            </div>
          )}

          {/* Choose Reason */}
          <div>
            <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted block mb-1.5">
              {t(lang, 'sosModal.needHeading')}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {sosReasons.map((r) => {
                const active = r.id === reasonId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setReasonId(r.id)}
                    className={`squish-btn text-left p-2.5 rounded-2xl border-2 transition ${
                      active
                        ? 'bg-rose-50 dark:bg-rose-500/20 border-rose-400 shadow-sm'
                        : 'bg-white dark:bg-twilight-bg border-sakura-200/70 dark:border-twilight-border'
                    }`}
                  >
                    <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                      {r.icon} {r.label}
                    </div>
                    <div className="text-[10px] font-semibold text-cocoaSoft dark:text-twilight-muted mt-0.5 leading-tight">
                      {r.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note & Safe Location */}
          <div className="space-y-2">
            <input
              type="text"
              maxLength={100}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t(lang, 'sosModal.notePlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-sakura-200/80 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-rose-400"
            />
            <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white dark:bg-twilight-bg border border-lavender-200 dark:border-twilight-border cursor-pointer">
              <span className="font-display text-[11.5px] font-bold text-cocoa dark:text-twilight-text">
                {t(lang, 'sosModal.locationLabel')}
              </span>
              <input
                type="checkbox"
                {...{ switch: '' }}
                checked={shareLocation}
                onChange={(e) => setShareLocation(e.target.checked)}
                className="bloom-switch shrink-0"
              />
            </label>
          </div>

          {/* Recipients Preview */}
          <div className="p-3 rounded-2xl bg-white/90 dark:bg-twilight-bg border border-lavender-200 dark:border-twilight-border space-y-1.5">
            <div className="font-display text-[10.5px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'sosModal.recipientsHeading')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-display font-bold ${
                  willNotifyPrimary
                    ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300'
                    : 'bg-oat dark:bg-twilight-soft text-cocoaSoft line-through'
                }`}
              >
                {willNotifyPrimary ? '✓' : '○'} {primaryGuardian?.name || 'Ibu Sari'} ({primaryRel})
              </span>

              {secondaryGuardian && (
                <span
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-display font-bold ${
                    willNotifySecondary
                      ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300'
                      : 'bg-lavender-100 dark:bg-twilight-soft text-cocoaSoft dark:text-twilight-muted'
                  }`}
                >
                  {willNotifySecondary
                    ? `✓ ${secondaryGuardian.name} (${secondaryRel})`
                    : t(lang, 'sosModal.guardianTwoLocked')}
                </span>
              )}

              <span
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-display font-bold ${
                  willNotifyTherapist
                    ? 'bg-lavender-100 dark:bg-lavender-400/25 text-lavender-500 dark:text-lavender-200'
                    : 'bg-sakura-50 dark:bg-twilight-soft text-cocoaSoft dark:text-twilight-muted'
                }`}
              >
                {willNotifyTherapist
                  ? t(lang, 'sosModal.therapistOnCallActive')
                  : plan?.limits?.therapistSosEscalation
                    ? t(lang, 'sosModal.therapistOnCallOff')
                    : t(lang, 'sosModal.therapistOnCallLocked')}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={sosQuota?.isReached}
            onClick={handleStartCountdown}
            className={`squish-btn w-full py-3.5 rounded-full font-display text-sm font-bold shadow-md ${
              sosQuota?.isReached
                ? 'bg-cocoaSoft/30 text-cocoaSoft cursor-not-allowed'
                : 'bg-rose-500 hover:bg-rose-600 border-b-4 border-rose-600 text-white'
            }`}
          >
            {t(lang, 'sosModal.triggerBtn')}
          </button>
        </div>
      )}

      {/* Official Indonesian 24/7 Hotlines */}
      <div className="pt-2 border-t border-sakura-200/70 dark:border-twilight-border space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-display text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
            {t(lang, 'sosModal.hotlinesHeading')}
          </span>
          {!activeSos && (
            <button
              type="button"
              onClick={onOpenBreathing}
              className="font-display text-[11px] font-bold text-lavender-500 dark:text-lavender-300 hover:underline"
            >
              {t(lang, 'sosModal.breatheFirstLink')}
            </button>
          )}
        </div>

        <div className="space-y-1.5">
          {emergencyHotlines.map((h) => (
            <div
              key={h.id}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white dark:bg-twilight-bg border border-sakura-200/60 dark:border-twilight-border"
            >
              <div className="min-w-0">
                <div className="font-display text-[11px] font-bold text-cocoa dark:text-twilight-text leading-tight">
                  {h.name}
                </div>
                <div className="text-[10px] font-semibold text-cocoaSoft dark:text-twilight-muted mt-0.5 leading-tight">
                  <span className="font-display font-bold text-rose-500 dark:text-rose-300">
                    {h.number}
                  </span>{' '}
                  · {h.region}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopyHotline(h)}
                  className="squish-btn px-2.5 py-1 rounded-full bg-lavender-100 dark:bg-twilight-soft font-display text-[10px] font-bold text-cocoa dark:text-twilight-text"
                >
                  {t(lang, 'sosModal.copyBtn')}
                </button>
                <a
                  href={`tel:${h.tel}`}
                  className="squish-btn px-2.5 py-1 rounded-full bg-matcha-400 text-white font-display text-[10px] font-bold"
                >
                  {t(lang, 'sosModal.callBtn')}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
