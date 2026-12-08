import { useEffect, useRef, useState } from 'react';
import {
  getDayLabel,
  getGuardianRelationLabel,
  getJournalEntryDisplay,
  getLastWeekArchive,
  getMoods,
  getSentReportDisplay,
  getSosEventDisplay,
  getSubscriptionPlans,
  formatRenewalDate,
} from '../data/bloomyData';
import { t } from '../i18n/translations';
import { isImeComposing } from '../utils/ime';
import BloomSwitch from '../components/feedback/BloomSwitch';
import UsageProgress from '../components/feedback/UsageProgress';
import MoodFace from '../components/icons/MoodFace';

const CHART_W = 300;
const CHART_H = 92;
const PAD_X = 20;
const PAD_Y = 16;

export default function FamilyScreen({
  state,
  plan,
  usage,
  report,
  onSelectTab,
  onOpenSos,
  onResolveSos,
  onOpenReportPreview,
  onUpdateGuardian,
  onTogglePermission,
  onToggleParentLock,
  onSwitchPlan,
  onToggleBillingCycle,
  onSaveEncouragementNote,
  onOpenEducation,
  onNotify,
}) {
  const lang = state.language || 'id';
  const activeTab = state.familyTab || 'report';
  const [weekView, setWeekView] = useState('current');
  const [selectedDayIdx, setSelectedDayIdx] = useState(6);
  const [pinInput, setPinInput] = useState('');

  const moods = getMoods(lang);
  const lastWeekArchive = getLastWeekArchive(lang);
  const subscriptionPlans = getSubscriptionPlans(lang);

  const primaryContact = state.sos?.contacts?.[0] || {
    id: 'g1',
    name: 'Ibu Sari',
    relation: 'Ibu',
    role: 'primary',
    phone: '+62 812-3456-7890',
    email: 'sari.keluarga@bloomy.id',
  };
  const secondaryContact = state.sos?.contacts?.[1] || {
    id: 'g2',
    name: 'Pak Budi',
    relation: 'Ayah',
    role: 'secondary',
    phone: '+62 813-9876-5432',
    email: 'budi.keluarga@bloomy.id',
  };

  const [primaryDraft, setPrimaryDraft] = useState(primaryContact);
  const [secondaryDraft, setSecondaryDraft] = useState(secondaryContact);
  const [noteDraft, setNoteDraft] = useState(
    state.parentMonitoring?.encouragementNote?.text || ''
  );

  const reportPanelRef = useRef(null);
  const sosPanelRef = useRef(null);
  const subPanelRef = useRef(null);

  useEffect(() => {
    setPrimaryDraft(primaryContact);
  }, [primaryContact]);

  useEffect(() => {
    setSecondaryDraft(secondaryContact);
  }, [secondaryContact]);

  useEffect(() => {
    const map = [
      { id: 'report', ref: reportPanelRef },
      { id: 'sos', ref: sosPanelRef },
      { id: 'subscription', ref: subPanelRef },
    ];
    const cleanups = map.map(({ id, ref }) => {
      const node = ref.current;
      if (!node) return () => {};
      const handler = () => onSelectTab(id);
      node.addEventListener('beforematch', handler);
      return () => node.removeEventListener('beforematch', handler);
    });
    return () => cleanups.forEach((fn) => fn());
  }, [onSelectTab]);

  const rawActiveSos = (state.sos?.events || []).find((ev) => ev.status === 'active') || null;
  const activeSos = rawActiveSos ? getSosEventDisplay(rawActiveSos, lang) : null;
  const permissions = state.parentMonitoring?.permissions || {};
  const isLocked = Boolean(state.parentMonitoring?.locked);
  const childName = state.user?.name || 'Nadia';
  const billingCycle = state.subscription?.billingCycle || 'monthly';
  const canViewArchive = Boolean(plan.limits.weeklyArchiveAccess);
  const showingArchive = weekView === 'archive';

  const chartMoods =
    showingArchive && canViewArchive ? lastWeekArchive.moods : state.weeklyMoods;

  const pts = chartMoods.map((m, i) => {
    const x = PAD_X + (i * (CHART_W - PAD_X * 2)) / Math.max(1, chartMoods.length - 1);
    const y = CHART_H - PAD_Y - ((m.score - 1) / 4) * (CHART_H - PAD_Y * 2);
    const sosList = showingArchive ? [] : report.sosByDay[m.day] || [];
    return {
      x,
      y,
      day: m.day,
      dayLabel: getDayLabel(m.day, lang),
      score: m.score,
      mood: m.mood || 'blooming',
      sosList,
    };
  });

  let smoothPath = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const midX = (p0.x + p1.x) / 2;
    smoothPath += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const areaPath = `${smoothPath} L ${pts[pts.length - 1].x} ${CHART_H - 2} L ${pts[0].x} ${CHART_H - 2} Z`;

  const selectedDay = pts[selectedDayIdx] || pts[pts.length - 1];
  const selectedDayMood = moods.find((m) => m.id === selectedDay.mood) || moods[0];

  const handleTabClick = (tabId, buttonEl) => {
    onSelectTab(tabId);
    buttonEl?.scrollIntoView?.({
      block: 'nearest',
      inline: 'nearest',
      container: 'nearest',
    });
  };

  const handleUnlockAttempt = (e) => {
    e.preventDefault();
    const expected = state.parentMonitoring?.pinCode || '1234';
    if (pinInput.trim() === expected) {
      onToggleParentLock(false);
      setPinInput('');
      onNotify?.(t(lang, 'toasts.dashboardUnlocked'));
    } else {
      onNotify?.(t(lang, 'toasts.pinInvalid', { pin: expected }));
    }
  };

  const handleSavePrimary = (e) => {
    e.preventDefault();
    if (!primaryDraft.name.trim() || !primaryDraft.phone.trim()) {
      onNotify?.(t(lang, 'toasts.fillPrimaryGuardian'));
      return;
    }
    onUpdateGuardian(0, primaryDraft);
  };

  const handleSaveSecondary = (e) => {
    e.preventDefault();
    if (!secondaryDraft.name.trim() || !secondaryDraft.phone.trim()) {
      onNotify?.(t(lang, 'toasts.fillSecondaryGuardian'));
      return;
    }
    onUpdateGuardian(1, secondaryDraft);
  };

  const submitEncouragementNote = () => {
    const clean = noteDraft.trim();
    if (!clean) {
      onNotify?.(t(lang, 'toasts.emptyEncourageNote'));
      return;
    }
    onSaveEncouragementNote(clean);
  };

  const handleSendNote = (e) => {
    e.preventDefault();
    submitEncouragementNote();
  };

  const statusPillClass =
    report.statusLevel === 'alert'
      ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-300 dark:border-rose-400/50'
      : report.statusLevel === 'attention'
        ? 'bg-butter-200 dark:bg-amber-400/20 text-amber-800 dark:text-amber-200 border-butter-300 dark:border-amber-400/40'
        : 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300 border-matcha-300 dark:border-matcha-400/40';

  const deltaBadge =
    report.deltaVsLastWeek >= 0
      ? t(lang, 'family.vsLastWeekPos', { delta: report.deltaVsLastWeek })
      : t(lang, 'family.vsLastWeekNeg', { delta: report.deltaVsLastWeek });

  const journalMoodCounts = state.journalEntries.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {});

  const familyTabs = [
    { id: 'report', label: t(lang, 'family.tabReport') },
    { id: 'sos', label: t(lang, 'family.tabSos') },
    { id: 'subscription', label: t(lang, 'family.tabSubscription') },
  ];

  const primaryRelationDisplay = getGuardianRelationLabel(primaryContact.relation, lang);

  return (
    <div className="screen-enter px-4 pt-2 pb-5 space-y-3.5">
      {/* Header Card */}
      <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border bloom-card space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-lavender-400/20 text-[10.5px] font-display font-bold text-lavender-500 dark:text-lavender-200">
              {t(lang, 'family.badge')}
            </span>
            <h1 className="font-display text-xl font-bold text-cocoa dark:text-twilight-text mt-1 leading-tight">
              {t(lang, 'family.title')}
            </h1>
            <p className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted mt-0.5">
              {t(lang, 'family.childLabel')}{' '}
              <span className="text-cocoa dark:text-twilight-text">{childName}</span> ·{' '}
              {t(lang, 'family.guardianLabel')}{' '}
              <span className="text-cocoa dark:text-twilight-text">
                {primaryContact.name} ({primaryRelationDisplay})
              </span>
              {plan.limits.maxGuardians >= 2 && secondaryContact?.name
                ? ` + ${secondaryContact.name}`
                : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleParentLock(!isLocked)}
            title={
              isLocked
                ? t(lang, 'family.lockBtnLockedTitle')
                : t(lang, 'family.lockBtnOpenTitle')
            }
            className={`squish-btn px-2.5 py-1.5 rounded-2xl border-2 font-display text-[10.5px] font-bold shrink-0 ${
              isLocked
                ? 'bg-rose-50 dark:bg-rose-500/20 border-rose-300 text-rose-600 dark:text-rose-300'
                : 'bg-oat dark:bg-twilight-bg border-lavender-200 dark:border-twilight-border text-cocoa dark:text-twilight-text'
            }`}
          >
            {isLocked ? t(lang, 'family.lockBtnLocked') : t(lang, 'family.lockBtnOpen')}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => onSelectTab('subscription')}
            className="squish-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sakura-100 dark:bg-sakura-400/20 text-[11px] font-display font-bold text-sakura-500 dark:text-sakura-200"
          >
            <span>{plan.badge}</span>
            <span>·</span>
            <span>{plan.name}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSos}
            className={`squish-btn inline-flex items-center gap-1 px-3 py-1 rounded-full font-display text-[11px] font-bold ${
              activeSos
                ? 'bg-rose-500 text-white sos-pulse'
                : 'bg-rose-50 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-400/40'
            }`}
          >
            <span>🆘</span>
            <span>{activeSos ? t(lang, 'family.sosActive') : t(lang, 'family.sosOpen')}</span>
          </button>
        </div>
      </section>

      {/* Parent PIN Lock */}
      {isLocked ? (
        <section className="p-5 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border bloom-card text-center space-y-3">
          <div className="text-3xl">🔐</div>
          <div>
            <h2 className="font-display text-base font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'family.pinTitle')}
            </h2>
            <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-0.5">
              {t(lang, 'family.pinDesc')}
              <br />
              <span className="text-[10.5px] opacity-80">{t(lang, 'family.pinDemo')}</span>
            </p>
          </div>
          <form onSubmit={handleUnlockAttempt} className="flex items-center gap-2 max-w-[230px] mx-auto">
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={t(lang, 'family.pinPlaceholder')}
              className="flex-1 px-3.5 py-2 rounded-2xl bg-oat dark:bg-twilight-bg border-2 border-lavender-200 dark:border-twilight-border text-center font-display text-sm font-bold tracking-widest focus:outline-none focus:border-sakura-400"
            />
            <button
              type="submit"
              className="squish-btn px-4 py-2 rounded-full bg-lavender-400 text-white font-display text-xs font-bold"
            >
              {t(lang, 'family.unlockBtn')}
            </button>
          </form>
          <div className="pt-2 border-t border-sakura-200/60 dark:border-twilight-border">
            <button
              type="button"
              onClick={onOpenSos}
              className="squish-btn w-full py-2.5 rounded-full bg-rose-500 text-white font-display text-xs font-bold"
            >
              {t(lang, 'family.sosAlwaysOpen')}
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Accessible 3-Tab Switcher */}
          <div
            role="tablist"
            {...{ focusgroup: 'tablist nomemory' }}
            aria-label={t(lang, 'family.tablistAria')}
            className="bloom-tablist phone-scroll p-1.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border bloom-card"
          >
            {familyTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`family-tab-${tab.id}`}
                  aria-selected={active}
                  {...(active ? { focusgroupstart: '' } : {})}
                  onClick={(e) => handleTabClick(tab.id, e.currentTarget)}
                  className={`bloom-tab px-2.5 py-2 rounded-2xl font-display text-[11px] font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-lavender-100 dark:bg-lavender-400/25 text-lavender-500 dark:text-lavender-200'
                      : 'text-cocoaSoft dark:text-twilight-muted hover:text-cocoa dark:hover:text-twilight-text'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* PANEL 1: WEEKLY REPORT */}
          <div
            ref={reportPanelRef}
            id="family-panel-report"
            role="tabpanel"
            aria-labelledby="family-tab-report"
            hidden={activeTab !== 'report' ? 'until-found' : undefined}
          >
            <div className="space-y-3.5 pt-1">
              {/* Week Toggle */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex p-1 rounded-full bg-white dark:bg-twilight-card border border-lavender-200 dark:border-twilight-border">
                  <button
                    type="button"
                    onClick={() => setWeekView('current')}
                    className={`px-3 py-1 rounded-full font-display text-[11px] font-bold transition ${
                      !showingArchive
                        ? 'bg-sakura-400 text-white'
                        : 'text-cocoaSoft dark:text-twilight-muted'
                    }`}
                  >
                    {t(lang, 'family.weekCurrent')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeekView('archive')}
                    className={`px-3 py-1 rounded-full font-display text-[11px] font-bold transition ${
                      showingArchive
                        ? 'bg-lavender-400 text-white'
                        : 'text-cocoaSoft dark:text-twilight-muted'
                    }`}
                  >
                    {t(lang, 'family.weekArchive')} {!canViewArchive ? '🔒' : ''}
                  </button>
                </div>
                <span className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                  {t(lang, 'family.digestScheduleShort')}
                </span>
              </div>

              {showingArchive && !canViewArchive ? (
                <div className="p-4 rounded-[26px] bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border text-center space-y-2.5 bloom-card">
                  <div className="text-2xl">📚</div>
                  <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                    {t(lang, 'family.archiveLockedTitle', { planName: plan.name })}
                  </h2>
                  <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted">
                    {t(lang, 'family.archiveLockedDesc')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTab('subscription')}
                    className="squish-btn px-4 py-2 rounded-full bg-sakura-400 text-white font-display text-xs font-bold border-b-4 border-sakura-500"
                  >
                    {t(lang, 'family.archiveLockedBtn')}
                  </button>
                </div>
              ) : (
                <>
                  {/* Wellbeing Hero Card */}
                  <section className="p-4 rounded-[28px] bg-gradient-to-br from-sakura-50 via-white to-lavender-50 dark:from-twilight-card dark:via-twilight-card dark:to-twilight-soft border-2 border-sakura-200/80 dark:border-twilight-border bloom-card space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-display text-[10.5px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted">
                          {showingArchive
                            ? lastWeekArchive.label
                            : t(lang, 'family.wellbeingHeroLabel')}
                        </span>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span className="font-display text-3xl font-bold text-cocoa dark:text-twilight-text">
                            {showingArchive
                              ? lastWeekArchive.wellbeingScore
                              : report.wellbeingScore}
                          </span>
                          <span className="font-display text-sm font-bold text-cocoaSoft dark:text-twilight-muted">
                            / 100
                          </span>
                          {!showingArchive && (
                            <span
                              className={`px-2 py-0.5 rounded-full font-display text-[10px] font-bold ${
                                report.deltaVsLastWeek >= 0
                                  ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300'
                                  : 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300'
                              }`}
                            >
                              {deltaBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full border font-display text-[10.5px] font-bold shrink-0 ${
                          showingArchive
                            ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300 border-matcha-300'
                            : statusPillClass
                        }`}
                      >
                        {showingArchive ? t(lang, 'family.calmStatus') : report.statusLabel}
                      </span>
                    </div>

                    <p className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted leading-relaxed">
                      {showingArchive
                        ? lastWeekArchive.highlightNote
                        : report.activeSosCount > 0
                          ? t(lang, 'family.sosActiveExplain', { name: childName })
                          : t(lang, 'family.wellbeingExplain', {
                              avg: report.moodAverage,
                              streak: state.streak,
                            })}
                    </p>
                  </section>

                  {/* 7-Day Interactive Mood & SOS Timeline */}
                  <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border bloom-card space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                        {t(lang, 'family.timelineTitle')}
                      </h2>
                      <span className="text-[10.5px] font-bold text-rose-500 dark:text-rose-300">
                        {t(lang, 'family.timelineLegend')}
                      </span>
                    </div>

                    <svg
                      viewBox={`0 0 ${CHART_W} ${CHART_H + 22}`}
                      className="w-full h-auto overflow-visible"
                    >
                      <defs>
                        <linearGradient id="familyReportArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF8FAB" stopOpacity="0.34" />
                          <stop offset="100%" stopColor="#E7DCFA" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>

                      {[PAD_Y, CHART_H / 2, CHART_H - PAD_Y].map((lineY) => (
                        <line
                          key={lineY}
                          x1={PAD_X}
                          y1={lineY}
                          x2={CHART_W - PAD_X}
                          y2={lineY}
                          stroke="currentColor"
                          className="text-sakura-200 dark:text-twilight-border"
                          strokeDasharray="4 4"
                          strokeWidth="1.2"
                        />
                      ))}

                      <path d={areaPath} fill="url(#familyReportArea)" />
                      <path
                        d={smoothPath}
                        fill="none"
                        stroke="#FF8FAB"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      {pts.map((p, idx) => {
                        const isSel = idx === selectedDayIdx;
                        const hasSos = p.sosList.length > 0;
                        return (
                          <g
                            key={p.day}
                            onClick={() => setSelectedDayIdx(idx)}
                            className="cursor-pointer"
                          >
                            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
                            {hasSos && (
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r="11"
                                fill="none"
                                stroke="#E11D48"
                                strokeWidth="2"
                                strokeDasharray="3 2"
                              />
                            )}
                            {isSel ? (
                              <>
                                <circle cx={p.x} cy={p.y} r="8.5" fill="#FFD6E0" opacity="0.8" />
                                <circle
                                  cx={p.x}
                                  cy={p.y}
                                  r="5"
                                  fill={hasSos ? '#E11D48' : '#FF8FAB'}
                                  stroke="#FFFFFF"
                                  strokeWidth="2"
                                />
                              </>
                            ) : (
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r="4.2"
                                fill={hasSos ? '#E11D48' : '#A78BFA'}
                                stroke="#FFFFFF"
                                strokeWidth="2"
                              />
                            )}
                            <text
                              x={p.x}
                              y={CHART_H + 15}
                              textAnchor="middle"
                              className="fill-cocoaSoft dark:fill-twilight-muted text-[9.5px] font-bold"
                            >
                              {p.dayLabel}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="p-2.5 rounded-2xl bg-oat dark:bg-twilight-bg border border-lavender-200/80 dark:border-twilight-border flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <MoodFace moodId={selectedDay.mood} className="w-6 h-6 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                            {selectedDay.dayLabel}: {selectedDayMood.label} ({selectedDay.score}/5)
                          </div>
                          <div className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted truncate">
                            {selectedDay.sosList.length > 0
                              ? t(lang, 'family.timelineSosDetail', {
                                  count: selectedDay.sosList.length,
                                  reason: selectedDay.sosList[0].reasonLabel,
                                  status:
                                    selectedDay.sosList[0].status === 'active'
                                      ? t(lang, 'family.statusActive')
                                      : t(lang, 'family.statusResolved'),
                                })
                              : t(lang, 'family.timelineStable')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 2x2 KPI Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-[22px] bg-white dark:bg-twilight-card border-2 border-sakura-200/70 dark:border-twilight-border bloom-card">
                      <div className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                        {t(lang, 'family.kpiMoodTitle')}
                      </div>
                      <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-0.5">
                        {showingArchive ? lastWeekArchive.moodAverage : report.moodAverage} / 5
                      </div>
                      <div className="text-[10px] font-bold text-sakura-500 dark:text-sakura-300">
                        {showingArchive
                          ? t(lang, 'family.kpiArchiveLowDays')
                          : t(lang, 'family.kpiLowDays', { count: report.lowMoodDaysCount })}
                      </div>
                    </div>

                    <div className="p-3 rounded-[22px] bg-white dark:bg-twilight-card border-2 border-matcha-200/80 dark:border-twilight-border bloom-card">
                      <div className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                        {t(lang, 'family.kpiGermasTitle')}
                      </div>
                      {permissions.shareHabitsAndEco || showingArchive ? (
                        <>
                          <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-0.5">
                            {showingArchive
                              ? `${lastWeekArchive.questCompletionPct}%`
                              : `${report.questPct}%`}
                          </div>
                          <div className="text-[10px] font-bold text-matcha-500 dark:text-matcha-300">
                            {showingArchive
                              ? `${lastWeekArchive.ecoCo2Kg}kg CO₂`
                              : `${report.ecoCo2Kg}kg CO₂ · ${state.waterCups}/8 ${t(lang, 'family.kpiCupsUnit')}`}
                          </div>
                        </>
                      ) : (
                        <div className="text-[11px] font-display font-bold text-cocoaSoft dark:text-twilight-muted mt-1.5">
                          {t(lang, 'family.kpiHidden')}
                        </div>
                      )}
                    </div>

                    <div className="p-3 rounded-[22px] bg-white dark:bg-twilight-card border-2 border-lavender-200/80 dark:border-twilight-border bloom-card">
                      <div className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                        {t(lang, 'family.kpiCareTitle')}
                      </div>
                      <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-0.5">
                        {showingArchive
                          ? `${lastWeekArchive.sessionsCount} ${t(lang, 'family.kpiSessionsUnit')}`
                          : `${state.bookings.length} ${t(lang, 'family.kpiSessionsUnit')}`}
                      </div>
                      <div className="text-[10px] font-bold text-lavender-500 dark:text-lavender-300">
                        {showingArchive
                          ? `${lastWeekArchive.chatMessagesCount} ${t(lang, 'family.kpiMsgUnit')} · ${lastWeekArchive.breathingMinutes}${t(lang, 'family.kpiBreathUnit')}`
                          : `${usage.chatMessages.used} ${t(lang, 'family.kpiMsgUnit')} · ${usage.breathingMinutes}${t(lang, 'family.kpiBreathUnit')}`}
                      </div>
                    </div>

                    <div className="p-3 rounded-[22px] bg-white dark:bg-twilight-card border-2 border-rose-200/80 dark:border-twilight-border bloom-card">
                      <div className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                        {t(lang, 'family.kpiSosTitle')}
                      </div>
                      <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text mt-0.5">
                        {showingArchive ? lastWeekArchive.sosCount : report.totalSosCount}{' '}
                        {t(lang, 'family.kpiIncidentsUnit')}
                      </div>
                      <div className="text-[10px] font-bold text-rose-500 dark:text-rose-300">
                        {showingArchive
                          ? t(lang, 'family.kpiAllCalm')
                          : report.activeSosCount > 0
                            ? t(lang, 'family.kpiActiveNow', { count: report.activeSosCount })
                            : t(lang, 'family.kpiResolvedCount', {
                                count: report.resolvedSosCount,
                              })}
                      </div>
                    </div>
                  </div>

                  {/* Kemenkes & Behavioral Intelligence Curriculum Progress */}
                  <section className="p-3.5 rounded-[24px] bg-matcha-50/75 dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border bloom-card space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                        {t(lang, 'family.curriculumCardTitle')}
                      </span>
                      {!showingArchive && onOpenEducation && (
                        <button
                          type="button"
                          onClick={onOpenEducation}
                          className="font-display text-[10.5px] font-bold text-matcha-500 dark:text-matcha-300 hover:underline"
                        >
                          {t(lang, 'family.viewModulesLink')}
                        </button>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
                      <span>{t(lang, 'family.curriculumPillars')}</span>
                      <span className="font-display text-cocoa dark:text-twilight-text">
                        {showingArchive
                          ? t(lang, 'family.curriculumCardCount', {
                              done: lastWeekArchive.completedModules,
                              total: report.totalModulesCount,
                            })
                          : t(lang, 'family.curriculumCardCount', {
                              done: report.completedModulesCount,
                              total: report.totalModulesCount,
                            })}
                      </span>
                    </div>
                    <progress
                      value={
                        showingArchive
                          ? lastWeekArchive.completedModules
                          : report.completedModulesCount
                      }
                      max={report.totalModulesCount}
                      aria-label={t(lang, 'family.curriculumAria')}
                      className="bloom-progress bloom-progress--matcha"
                    />
                  </section>

                  {/* Privacy-Safe Journal Digest */}
                  {!showingArchive && (
                    <section className="p-3.5 rounded-[24px] bg-butter-100/65 dark:bg-twilight-card border-2 border-butter-300/80 dark:border-twilight-border space-y-2 bloom-card">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                          {t(lang, 'family.journalCardTitle', {
                            count: state.journalEntries.length,
                          })}
                        </span>
                        <span className="text-[10px] font-display font-bold px-2 py-0.5 rounded-full bg-white dark:bg-twilight-soft text-cocoaSoft dark:text-twilight-muted">
                          {permissions.hidePrivateJournalText
                            ? t(lang, 'family.journalPrivateTag')
                            : t(lang, 'family.journalSharedTag')}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(journalMoodCounts).map(([moodId, count]) => {
                          const m = moods.find((x) => x.id === moodId);
                          return (
                            <span
                              key={moodId}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white dark:bg-twilight-bg text-[10.5px] font-bold"
                            >
                              <MoodFace moodId={moodId} className="w-3.5 h-3.5" />
                              <span>
                                {m?.label || moodId}: {count}
                              </span>
                            </span>
                          );
                        })}
                      </div>

                      {permissions.hidePrivateJournalText ? (
                        <p className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted">
                          {t(lang, 'family.journalPrivateExplain', { name: childName })}
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {state.journalEntries.slice(0, 2).map((rawEntry) => {
                            const entry = getJournalEntryDisplay(rawEntry, lang);
                            return (
                              <div
                                key={entry.id}
                                className="p-2.5 rounded-2xl bg-white dark:bg-twilight-bg text-[11px] font-semibold text-cocoa dark:text-twilight-text"
                              >
                                <span className="text-[10px] font-bold text-cocoaSoft block">
                                  {entry.date}
                                </span>
                                {entry.text}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  )}

                  {/* Linked Subscription Quota Meters */}
                  {!showingArchive && (
                    <section className="p-3.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border space-y-2.5 bloom-card">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                            {t(lang, 'family.quotaCardTitle', { planName: plan.name })}
                          </div>
                          <div className="text-[10px] font-semibold text-cocoaSoft dark:text-twilight-muted">
                            {t(lang, 'family.quotaCardSubtitle', {
                              price:
                                billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice,
                              period: plan.period,
                            })}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectTab('subscription')}
                          className="font-display text-[11px] font-bold text-sakura-500 dark:text-sakura-300 hover:underline shrink-0"
                        >
                          {t(lang, 'family.managePlanLink')}
                        </button>
                      </div>

                      <div className="space-y-2">
                        <UsageProgress
                          lang={lang}
                          compact
                          icon="🎟️"
                          label={t(lang, 'family.quotaSessionsLabel')}
                          quota={usage.sessions}
                          tone="sakura"
                        />
                        <UsageProgress
                          lang={lang}
                          compact
                          icon="🆘"
                          label={t(lang, 'family.quotaSosLabel')}
                          quota={usage.sosAlerts}
                          tone="rose"
                        />
                        <UsageProgress
                          lang={lang}
                          compact
                          icon="💬"
                          label={t(lang, 'family.quotaChatLabel')}
                          quota={usage.chatMessages}
                          tone="lavender"
                        />
                      </div>
                    </section>
                  )}

                  {/* Parenting Tips + Encouragement Note + Export Digest */}
                  {!showingArchive && (
                    <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border space-y-3 bloom-card">
                      <div>
                        <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text mb-1.5">
                          {t(lang, 'family.tipsHeading')}
                        </h2>
                        <ul className="space-y-1.5">
                          {report.parentRecommendations.map((tip, i) => (
                            <li
                              key={i}
                              className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted flex items-start gap-1.5"
                            >
                              <span className="text-matcha-500 font-bold">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <form
                        onSubmit={handleSendNote}
                        className="pt-2 border-t border-sakura-200/60 dark:border-twilight-border space-y-2"
                      >
                        <label
                          htmlFor="parentEncourageInput"
                          className="font-display text-xs font-bold text-cocoa dark:text-twilight-text block"
                        >
                          {t(lang, 'family.encourageLabel', { name: childName })}
                        </label>
                        <div className="flex gap-2">
                          <input
                            id="parentEncourageInput"
                            type="text"
                            maxLength={140}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                if (isImeComposing(e)) return;
                                submitEncouragementNote();
                              }
                            }}
                            placeholder={t(lang, 'family.encouragePlaceholder')}
                            className="flex-1 px-3 py-2 rounded-2xl bg-oat dark:bg-twilight-bg border-2 border-matcha-200 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-matcha-400"
                          />
                          <button
                            type="submit"
                            className="squish-btn px-3.5 py-2 rounded-2xl bg-matcha-400 text-white font-display text-xs font-bold shrink-0"
                          >
                            {t(lang, 'family.sendBtn')}
                          </button>
                        </div>
                      </form>

                      <button
                        type="button"
                        onClick={onOpenReportPreview}
                        className="squish-btn w-full py-3 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold shadow-sm"
                      >
                        {t(lang, 'family.previewReportBtn')}
                      </button>

                      {(state.parentMonitoring?.sentReports || []).length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="font-display text-[10.5px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted">
                            {t(lang, 'family.sentHistoryHeading')}
                          </div>
                          {state.parentMonitoring.sentReports.slice(0, 3).map((rawItem) => {
                            const item = getSentReportDisplay(rawItem, lang);
                            return (
                              <div
                                key={item.id}
                                className="flex items-center justify-between px-3 py-2 rounded-2xl bg-oat dark:bg-twilight-bg text-[11px] font-semibold"
                              >
                                <span className="truncate">
                                  {item.sentAt} · {item.recipient}
                                </span>
                                <span className="font-display font-bold text-lavender-500 dark:text-lavender-300 shrink-0">
                                  {item.score}/100
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  )}
                </>
              )}
            </div>
          </div>

          {/* PANEL 2: SOS & SAFETY */}
          <div
            ref={sosPanelRef}
            id="family-panel-sos"
            role="tabpanel"
            aria-labelledby="family-tab-sos"
            hidden={activeTab !== 'sos' ? 'until-found' : undefined}
          >
            <div className="space-y-3.5 pt-1">
              {activeSos ? (
                <section className="p-4 rounded-[26px] bg-rose-50 dark:bg-rose-500/15 border-2 border-rose-300 dark:border-rose-400/50 space-y-2.5 bloom-card">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-rose-600 dark:text-rose-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                      {t(lang, 'family.activeSosBar', { time: activeSos.timestamp })}
                    </span>
                    <button
                      type="button"
                      onClick={onOpenSos}
                      className="font-display text-[11px] font-bold text-rose-600 dark:text-rose-300 underline"
                    >
                      {t(lang, 'family.openSosPanelLink')}
                    </button>
                  </div>
                  <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                    {activeSos.reasonLabel}
                  </div>
                  <button
                    type="button"
                    onClick={() => onResolveSos(activeSos.id)}
                    className="squish-btn w-full py-2.5 rounded-full bg-matcha-400 text-white font-display text-xs font-bold border-b-4 border-matcha-500"
                  >
                    {t(lang, 'family.markHandledBtn')}
                  </button>
                </section>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSos}
                  className="squish-btn w-full p-3.5 rounded-[24px] bg-rose-500 hover:bg-rose-600 border-b-4 border-rose-600 text-white font-display text-xs font-bold shadow-sm flex items-center justify-between"
                >
                  <span>{t(lang, 'family.openSosCenterBtn')}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[10.5px]">
                    {usage.sosAlerts.isUnlimited
                      ? t(lang, 'family.unlimitedBadge')
                      : t(lang, 'family.usedCount', {
                          used: usage.sosAlerts.used,
                          limit: usage.sosAlerts.limit,
                        })}
                  </span>
                </button>
              )}

              {/* Weekly SOS Log */}
              <section className="p-4 rounded-[26px] bg-white dark:bg-twilight-card border-2 border-sakura-200/80 dark:border-twilight-border space-y-2.5 bloom-card">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                    {t(lang, 'family.sosLogHeading')}
                  </h2>
                  <span className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                    {t(lang, 'family.sosLogCount', {
                      count: (state.sos?.events || []).length,
                    })}
                  </span>
                </div>

                {(state.sos?.events || []).length === 0 ? (
                  <div className="p-3 rounded-2xl bg-oat dark:bg-twilight-bg text-center text-xs font-semibold text-cocoaSoft dark:text-twilight-muted">
                    {t(lang, 'family.sosLogEmpty')}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {state.sos.events.map((rawEv) => {
                      const ev = getSosEventDisplay(rawEv, lang);
                      return (
                        <article
                          key={ev.id}
                          className="p-3 rounded-2xl bg-oat dark:bg-twilight-bg border border-sakura-200/70 dark:border-twilight-border space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <MoodFace moodId={ev.moodAtTime || 'rainy'} className="w-5 h-5 shrink-0" />
                              <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text truncate">
                                {ev.reasonLabel}
                              </span>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-full font-display text-[10px] font-bold shrink-0 ${
                                ev.status === 'active'
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300'
                              }`}
                            >
                              {ev.status === 'active'
                                ? t(lang, 'family.statusActive')
                                : t(lang, 'family.statusResolved')}
                            </span>
                          </div>
                          <div className="text-[10.5px] font-bold text-cocoaSoft dark:text-twilight-muted">
                            {ev.timestamp} · {ev.planAtTime} ·{' '}
                            {ev.locationShared
                              ? t(lang, 'family.locShared')
                              : t(lang, 'family.locPrivate')}
                          </div>
                          {ev.note && (
                            <p className="text-[11px] font-semibold text-cocoa dark:text-twilight-text">
                              “{ev.note}”
                            </p>
                          )}
                          <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
                            <span className="text-[10px] font-semibold text-lavender-500 dark:text-lavender-300">
                              {t(lang, 'family.forwardedTo', {
                                targets: (ev.notifiedTargets || []).join(', '),
                              })}
                            </span>
                            {ev.status === 'active' && (
                              <button
                                type="button"
                                onClick={() => onResolveSos(ev.id)}
                                className="squish-btn px-2.5 py-1 rounded-full bg-matcha-400 text-white font-display text-[10px] font-bold"
                              >
                                {t(lang, 'family.markSafeBtn')}
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Emergency Guardian Contacts */}
              <section className="p-4 rounded-[26px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border space-y-3 bloom-card">
                <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                  {t(lang, 'family.guardiansHeading', {
                    active: usage.activeGuardiansCount,
                    max: plan.limits.maxGuardians,
                  })}
                </h2>

                <form
                  onSubmit={handleSavePrimary}
                  className="p-3 rounded-2xl bg-oat dark:bg-twilight-bg border border-lavender-200 dark:border-twilight-border space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                      {t(lang, 'family.primaryGuardian')}
                    </span>
                    <span className="text-[10px] font-bold text-matcha-500 dark:text-matcha-300">
                      {t(lang, 'family.alwaysActive')}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={primaryDraft.name}
                      onChange={(e) =>
                        setPrimaryDraft((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder={t(lang, 'family.namePlaceholder')}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-sakura-200 dark:border-twilight-border text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={primaryDraft.relation}
                      onChange={(e) =>
                        setPrimaryDraft((prev) => ({ ...prev, relation: e.target.value }))
                      }
                      placeholder={t(lang, 'family.relationPlaceholder')}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-sakura-200 dark:border-twilight-border text-xs font-semibold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="tel"
                      value={primaryDraft.phone}
                      onChange={(e) =>
                        setPrimaryDraft((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder={t(lang, 'family.phonePlaceholder')}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-sakura-200 dark:border-twilight-border text-xs font-semibold"
                    />
                    <input
                      type="email"
                      value={primaryDraft.email}
                      onChange={(e) =>
                        setPrimaryDraft((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder={t(lang, 'family.emailPlaceholder')}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-sakura-200 dark:border-twilight-border text-xs font-semibold"
                    />
                  </div>
                  <button
                    type="submit"
                    className="squish-btn w-full py-2 rounded-full bg-lavender-400 text-white font-display text-[11px] font-bold"
                  >
                    {t(lang, 'family.savePrimaryBtn')}
                  </button>
                </form>

                {plan.limits.maxGuardians >= 2 ? (
                  <form
                    onSubmit={handleSaveSecondary}
                    className="p-3 rounded-2xl bg-matcha-50/60 dark:bg-twilight-bg border border-matcha-200 dark:border-twilight-border space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                        {t(lang, 'family.secondaryGuardian')}
                      </span>
                      <span className="text-[10px] font-bold text-matcha-500 dark:text-matcha-300">
                        {t(lang, 'family.activePlanBadge')}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={secondaryDraft.name}
                        onChange={(e) =>
                          setSecondaryDraft((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder={t(lang, 'family.namePlaceholder')}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-matcha-200 dark:border-twilight-border text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={secondaryDraft.relation}
                        onChange={(e) =>
                          setSecondaryDraft((prev) => ({ ...prev, relation: e.target.value }))
                        }
                        placeholder={t(lang, 'family.relationPlaceholder')}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-matcha-200 dark:border-twilight-border text-xs font-semibold"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="tel"
                        value={secondaryDraft.phone}
                        onChange={(e) =>
                          setSecondaryDraft((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder={t(lang, 'family.phonePlaceholder')}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-matcha-200 dark:border-twilight-border text-xs font-semibold"
                      />
                      <input
                        type="email"
                        value={secondaryDraft.email}
                        onChange={(e) =>
                          setSecondaryDraft((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder={t(lang, 'family.emailPlaceholder')}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-twilight-card border border-matcha-200 dark:border-twilight-border text-xs font-semibold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="squish-btn w-full py-2 rounded-full bg-matcha-400 text-white font-display text-[11px] font-bold"
                    >
                      {t(lang, 'family.saveSecondaryBtn')}
                    </button>
                  </form>
                ) : (
                  <div className="p-3 rounded-2xl bg-oat dark:bg-twilight-bg border-2 border-dashed border-lavender-300 dark:border-twilight-border flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                        {t(lang, 'family.secondaryLockedTitle', { name: secondaryContact.name })}
                      </div>
                      <div className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted">
                        {t(lang, 'family.secondaryLockedDesc')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectTab('subscription')}
                      className="squish-btn px-3 py-1.5 rounded-full bg-lavender-400 text-white font-display text-[10.5px] font-bold shrink-0"
                    >
                      {t(lang, 'family.unlockPlanBtn')}
                    </button>
                  </div>
                )}
              </section>

              {/* Monitoring & Privacy Rules */}
              <section className="p-4 rounded-[26px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border space-y-2.5 bloom-card">
                <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                  {t(lang, 'family.rulesHeading')}
                </h2>

                <BloomSwitch
                  id="perm-auto-sos"
                  label={t(lang, 'family.ruleAutoSosLabel')}
                  description={t(lang, 'family.ruleAutoSosDesc')}
                  checked={permissions.autoNotifyParentOnSos}
                  onChange={(val) => onTogglePermission('autoNotifyParentOnSos', val)}
                />

                <BloomSwitch
                  id="perm-therapist-sos"
                  label={t(lang, 'family.ruleTherapistSosLabel')}
                  description={t(lang, 'family.ruleTherapistSosDesc')}
                  checked={
                    plan.limits.therapistSosEscalation && permissions.escalateSosToTherapist
                  }
                  lockedBadge={!plan.limits.therapistSosEscalation ? 'Plus+' : undefined}
                  onLockedClick={() => onSelectTab('subscription')}
                  onChange={(val) => onTogglePermission('escalateSosToTherapist', val)}
                />

                <BloomSwitch
                  id="perm-sunday-digest"
                  label={t(lang, 'family.ruleSundayDigestLabel')}
                  description={t(lang, 'family.ruleSundayDigestDesc')}
                  checked={permissions.autoSundayDigest}
                  onChange={(val) => onTogglePermission('autoSundayDigest', val)}
                />

                <BloomSwitch
                  id="perm-low-mood"
                  label={t(lang, 'family.ruleLowMoodLabel')}
                  description={t(lang, 'family.ruleLowMoodDesc')}
                  checked={plan.limits.lowMoodRiskAlerts && permissions.lowMoodRiskAlert}
                  lockedBadge={!plan.limits.lowMoodRiskAlerts ? 'Plus+' : undefined}
                  onLockedClick={() => onSelectTab('subscription')}
                  onChange={(val) => onTogglePermission('lowMoodRiskAlert', val)}
                />

                <BloomSwitch
                  id="perm-hide-journal"
                  label={t(lang, 'family.ruleHideJournalLabel')}
                  description={t(lang, 'family.ruleHideJournalDesc')}
                  checked={permissions.hidePrivateJournalText}
                  onChange={(val) => onTogglePermission('hidePrivateJournalText', val)}
                />

                <BloomSwitch
                  id="perm-share-habits"
                  label={t(lang, 'family.ruleShareHabitsLabel')}
                  description={t(lang, 'family.ruleShareHabitsDesc')}
                  checked={permissions.shareHabitsAndEco}
                  onChange={(val) => onTogglePermission('shareHabitsAndEco', val)}
                />
              </section>
            </div>
          </div>

          {/* PANEL 3: SUBSCRIPTION & QUOTAS */}
          <div
            ref={subPanelRef}
            id="family-panel-subscription"
            role="tabpanel"
            aria-labelledby="family-tab-subscription"
            hidden={activeTab !== 'subscription' ? 'until-found' : undefined}
          >
            <div className="space-y-3.5 pt-1">
              {/* Active Plan Card */}
              <section className="p-4 rounded-[28px] bg-gradient-to-br from-lavender-100 via-white to-sakura-50 dark:from-twilight-card dark:via-twilight-card dark:to-twilight-soft border-2 border-lavender-300/80 dark:border-twilight-border space-y-2.5 bloom-card">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-twilight-bg font-display text-[10.5px] font-bold text-sakura-500 dark:text-sakura-300">
                      {t(lang, 'family.activePlanTag', {
                        status: t(lang, 'family.planStatusActive'),
                      })}
                    </span>
                    <h2 className="font-display text-xl font-bold text-cocoa dark:text-twilight-text mt-1">
                      {plan.badge} {plan.name}
                    </h2>
                    <p className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text">
                      {billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice}
                      <span className="text-[11px] font-semibold">{plan.period}</span>
                    </div>
                    <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                      {t(lang, 'family.renewDate', { date: formatRenewalDate(state.subscription?.renewalDate, lang) })}
                    </div>
                  </div>
                </div>

                {/* Billing Cycle */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
                    {t(lang, 'family.billingCycleLabel')}
                  </span>
                  <div className="inline-flex p-0.5 rounded-full bg-white dark:bg-twilight-bg border border-lavender-200 dark:border-twilight-border">
                    <button
                      type="button"
                      onClick={() => onToggleBillingCycle('monthly')}
                      className={`px-3 py-1 rounded-full font-display text-[10.5px] font-bold ${
                        billingCycle === 'monthly'
                          ? 'bg-lavender-400 text-white'
                          : 'text-cocoaSoft dark:text-twilight-muted'
                      }`}
                    >
                      {t(lang, 'family.monthlyBtn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBillingCycle('yearly')}
                      className={`px-3 py-1 rounded-full font-display text-[10.5px] font-bold ${
                        billingCycle === 'yearly'
                          ? 'bg-matcha-400 text-white'
                          : 'text-cocoaSoft dark:text-twilight-muted'
                      }`}
                    >
                      {t(lang, 'family.yearlyBtn')}
                    </button>
                  </div>
                </div>
              </section>

              {/* Real-Time Weekly Quota Meters */}
              <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200/80 dark:border-twilight-border space-y-3 bloom-card">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                    {t(lang, 'family.usageTitle')}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-matcha-100 dark:bg-matcha-400/20 font-display text-[10px] font-bold text-matcha-500 dark:text-matcha-300">
                    {t(lang, 'family.breathMinsChip', { mins: usage.breathingMinutes })}
                  </span>
                </div>

                <div className="space-y-3">
                  <UsageProgress
                    lang={lang}
                    icon="🎟️"
                    label={t(lang, 'family.quotaSessionsLabel')}
                    quota={usage.sessions}
                    tone="sakura"
                  />
                  <UsageProgress
                    lang={lang}
                    icon="🆘"
                    label={t(lang, 'family.quotaSosLabel')}
                    quota={usage.sosAlerts}
                    tone="rose"
                  />
                  <UsageProgress
                    lang={lang}
                    icon="💬"
                    label={t(lang, 'family.quotaChatLabel')}
                    quota={usage.chatMessages}
                    tone="lavender"
                  />
                  <UsageProgress
                    lang={lang}
                    icon="📩"
                    label={t(lang, 'family.quotaReportsLabel')}
                    quota={usage.reportExports}
                    tone="matcha"
                  />
                  <UsageProgress
                    lang={lang}
                    icon="🌱"
                    label={t(lang, 'family.quotaQuestsLabel')}
                    quota={usage.customQuests}
                    tone="matcha"
                  />
                </div>

                <p className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted leading-snug">
                  {t(lang, 'family.usageFootnote', { name: childName })}
                </p>
              </section>

              {/* Compare & Switch Plans */}
              <section className="space-y-2.5">
                <h2 className="font-display text-xs font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1">
                  {t(lang, 'family.comparePlansHeading')}
                </h2>
                {subscriptionPlans.map((tier) => {
                  const isCurrent = tier.id === plan.id;
                  const priceLabel =
                    billingCycle === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
                  return (
                    <article
                      key={tier.id}
                      className={`p-4 rounded-[26px] border-2 space-y-2.5 bloom-card transition ${
                        isCurrent
                          ? 'bg-sakura-50 dark:bg-twilight-card border-sakura-400'
                          : 'bg-white dark:bg-twilight-card border-lavender-200/80 dark:border-twilight-border'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-display text-base font-bold text-cocoa dark:text-twilight-text">
                              {tier.badge} {tier.name}
                            </span>
                            {tier.popular && (
                              <span className="px-2 py-0.5 rounded-full bg-butter-200 text-[9.5px] font-display font-bold text-cocoa">
                                {t(lang, 'family.popularBadge')}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted">
                            {tier.tagline}
                          </p>
                        </div>
                        <div className="font-display text-sm font-bold text-sakura-500 dark:text-sakura-300 shrink-0">
                          {priceLabel}
                          <span className="text-[10.5px]">{tier.period}</span>
                        </div>
                      </div>

                      <ul className="space-y-1">
                        {tier.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="text-[11px] font-semibold text-cocoa dark:text-twilight-text flex items-start gap-1.5"
                          >
                            <span className="text-matcha-500 font-bold">✓</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        disabled={isCurrent}
                        onClick={() => onSwitchPlan(tier.id)}
                        className={`squish-btn w-full py-2.5 rounded-full font-display text-xs font-bold ${
                          isCurrent
                            ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-300 cursor-default'
                            : 'bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white'
                        }`}
                      >
                        {isCurrent
                          ? t(lang, 'family.currentPlanBtn')
                          : t(lang, 'family.choosePlanBtn', { planName: tier.name })}
                      </button>
                    </article>
                  );
                })}
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
