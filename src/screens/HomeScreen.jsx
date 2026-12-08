import { useState } from 'react';
import {
  getBookingDisplay,
  getEncouragementDisplay,
  getFocusLabel,
  getGreeting,
  getMoods,
  getPatAffirmations,
  getPlantLabels,
  getQuestLabel,
  getSosEventDisplay,
  getTherapistById,
} from '../data/bloomyData';
import { t } from '../i18n/translations';
import BloomyMascot from '../components/icons/BloomyMascot';
import MoodFace from '../components/icons/MoodFace';
import PottedPlant from '../components/icons/PottedPlant';
import TherapistAvatar from '../components/icons/TherapistAvatar';

const PAT_EMOJIS = ['💖', '🌸', '✨', '🌷'];

export default function HomeScreen({
  state,
  plan,
  report,
  usage,
  activeSos,
  encouragementNote,
  onSelectMood,
  onToggleQuest,
  onDeleteQuest,
  onChangeWater,
  onOpenProfile,
  onOpenAddQuest,
  onOpenEcoHabits,
  onOpenBreathing,
  onOpenWaitingRoom,
  onOpenLiveChat,
  onNavigateBooking,
  onOpenEducation,
  onOpenSos,
  onResolveSos,
  onLikeParentNote,
  onOpenFamilyTab,
  onNotify,
}) {
  const [patKey, setPatKey] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState([]);

  const lang = state.language || 'id';
  const moods = getMoods(lang);
  const affirmations = getPatAffirmations(lang);
  const plantLabels = getPlantLabels(lang);

  const moodObj = moods.find((m) => m.id === state.selectedMood) || moods[0];
  const doneCount = state.quests.filter((q) => q.done).length;
  const totalQuests = Math.max(1, state.quests.length);
  const plantStage =
    doneCount === 0 ? 0 : doneCount >= totalQuests ? 3 : doneCount === 1 ? 1 : 2;
  const rawNextSession = state.bookings[0] || null;
  const nextSession = rawNextSession ? getBookingDisplay(rawNextSession, lang) : null;
  const therapist = getTherapistById(nextSession?.therapistId, lang);
  const ecoCo2 = state.ecoHabits
    .filter((e) => e.done)
    .reduce((sum, e) => sum + e.co2, 0)
    .toFixed(1);

  const dispActiveSos = activeSos ? getSosEventDisplay(activeSos, lang) : null;
  const dispNote = encouragementNote ? getEncouragementDisplay(encouragementNote, lang) : null;
  const isTenderMood = state.selectedMood === 'rainy' || state.selectedMood === 'sleepy';

  const handlePatBloomy = () => {
    setPatKey((k) => k + 1);
    const id = Date.now() + Math.random();
    const emoji = PAT_EMOJIS[Math.floor(Math.random() * PAT_EMOJIS.length)];
    setFloatingHearts((prev) => [...prev, { id, emoji }]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => item.id !== id));
    }, 900);

    const msg = affirmations[Math.floor(Math.random() * affirmations.length)];
    onNotify(msg);
  };

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      {/* Greeting + Plan Badge + SOS & Settings */}
      <div className="flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            {getGreeting(lang)},
          </p>
          <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text leading-tight">
            {state.user.name || 'Nadia'}! ✨
          </h1>
          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-200 dark:bg-lavender-400/25 text-[11px] font-display font-semibold text-cocoa dark:text-lavender-200">
              🌷 {getFocusLabel(state.user.focus, lang)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-butter-200 dark:bg-butter-300/25 text-[11px] font-display font-semibold text-cocoa dark:text-butter-200">
              🔥 {t(lang, 'home.streakLabel', { count: state.streak })}
            </span>
            {plan && (
              <button
                type="button"
                onClick={() => onOpenFamilyTab('subscription')}
                className="squish-btn inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sakura-100 dark:bg-sakura-400/20 text-[11px] font-display font-bold text-sakura-500 dark:text-sakura-200"
              >
                {plan.badge}
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSos}
            title={t(lang, 'home.sosBtnTitle')}
            className={`squish-btn h-10 px-2.5 rounded-2xl border-2 flex items-center gap-1 font-display text-xs font-bold shadow-sm ${
              dispActiveSos
                ? 'bg-rose-500 border-rose-600 text-white sos-pulse'
                : 'bg-rose-50 dark:bg-rose-500/20 border-rose-300 dark:border-rose-400/40 text-rose-600 dark:text-rose-200'
            }`}
          >
            <span>🆘</span>
            <span>SOS</span>
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            title={t(lang, 'home.profileBtnTitle')}
            className="squish-btn w-10 h-10 rounded-2xl bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border flex items-center justify-center text-base shadow-sm"
          >
            ⚙️
          </button>
        </div>
      </div>

      {/* Active SOS Banner */}
      {dispActiveSos && (
        <section className="p-3.5 rounded-[24px] bg-rose-50 dark:bg-rose-500/15 border-2 border-rose-300 dark:border-rose-400/50 bloom-card space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-display text-xs font-bold text-rose-600 dark:text-rose-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              {t(lang, 'home.activeSosBanner', { reason: dispActiveSos.reasonLabel })}
            </div>
            <span className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {dispActiveSos.timestamp}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onOpenSos}
              className="squish-btn py-2 rounded-full bg-white dark:bg-twilight-card border border-rose-300 dark:border-rose-400/40 font-display text-[11px] font-bold text-rose-600 dark:text-rose-200"
            >
              {t(lang, 'home.viewSosOptions')}
            </button>
            <button
              type="button"
              onClick={() => onResolveSos(dispActiveSos.id)}
              className="squish-btn py-2 rounded-full bg-matcha-400 border-b-2 border-matcha-500 text-white font-display text-[11px] font-bold"
            >
              {t(lang, 'home.imSafeBtn')}
            </button>
          </div>
        </section>
      )}

      {/* Tender Mood Nudge */}
      {isTenderMood && !dispActiveSos && (
        <section className="p-3 rounded-[22px] bg-lavender-50 dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border flex items-center justify-between gap-2 bloom-card">
          <div className="min-w-0">
            <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'home.tenderTitle')}
            </div>
            <div className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'home.tenderDesc')}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenBreathing}
              className="squish-btn px-2.5 py-1.5 rounded-full bg-white dark:bg-twilight-soft font-display text-[10.5px] font-bold text-lavender-500 dark:text-lavender-200"
            >
              {t(lang, 'home.breathChip')}
            </button>
            <button
              type="button"
              onClick={onOpenSos}
              className="squish-btn px-2.5 py-1.5 rounded-full bg-rose-500 text-white font-display text-[10.5px] font-bold"
            >
              SOS
            </button>
          </div>
        </section>
      )}

      {/* Parent Encouragement Note */}
      {dispNote && (
        <section className="p-3.5 rounded-[24px] bg-butter-100/80 dark:bg-twilight-card border-2 border-butter-300/80 dark:border-twilight-border bloom-card space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[11px] font-bold text-cocoa dark:text-butter-200">
              {t(lang, 'home.noteFrom', { from: dispNote.from })}
            </span>
            <span className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {dispNote.timestamp}
            </span>
          </div>
          <p className="text-xs font-semibold text-cocoa dark:text-twilight-text leading-relaxed">
            “{dispNote.text}”
          </p>
          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={onLikeParentNote}
              className={`squish-btn px-2.5 py-1 rounded-full font-display text-[10.5px] font-bold ${
                dispNote.likedByChild
                  ? 'bg-sakura-400 text-white'
                  : 'bg-white dark:bg-twilight-soft text-sakura-500 dark:text-sakura-300'
              }`}
            >
              {dispNote.likedByChild ? t(lang, 'home.heartSent') : t(lang, 'home.sendHeart')}
            </button>
            <button
              type="button"
              onClick={() => onOpenFamilyTab('report')}
              className="font-display text-[10.5px] font-bold text-lavender-500 dark:text-lavender-300 hover:underline"
            >
              {t(lang, 'home.familySpaceLink')}
            </button>
          </div>
        </section>
      )}

      {/* Bloomy Mood Companion Card */}
      <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200/80 dark:border-twilight-border bloom-card relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button"
            onClick={handlePatBloomy}
            title={t(lang, 'home.patTitle')}
            className="relative animate-float shrink-0 cursor-pointer focus:outline-none"
          >
            <div key={patKey} className={patKey > 0 ? 'animate-pat' : ''}>
              <BloomyMascot moodId={state.selectedMood} className="w-[72px] h-[72px]" />
            </div>
            {floatingHearts.map((heart) => (
              <span
                key={heart.id}
                className="float-heart text-lg"
                style={{ left: '26px', top: '0px' }}
              >
                {heart.emoji}
              </span>
            ))}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="font-display text-xs font-bold uppercase tracking-wide text-sakura-500 dark:text-sakura-300">
                {t(lang, 'home.bloomySays')}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sakura-100 dark:bg-sakura-400/20 text-cocoa dark:text-sakura-200">
                {moodObj.label}
              </span>
            </div>
            <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text">
              “{moodObj.quote}”
            </p>
            <p className="text-[10px] font-bold text-cocoaSoft/75 dark:text-twilight-muted/75 mt-0.5">
              {t(lang, 'home.patHint')}
            </p>
          </div>
        </div>

        {/* 5 Mood Buttons */}
        <div className="grid grid-cols-5 gap-1.5">
          {moods.map((m) => {
            const active = m.id === state.selectedMood;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMood(m.id)}
                className={`squish-btn flex flex-col items-center py-2 px-1 rounded-2xl border-2 transition ${
                  active
                    ? 'bg-sakura-100 dark:bg-sakura-400/25 border-sakura-400 scale-[1.04] shadow-sm'
                    : 'bg-oat dark:bg-twilight-bg border-transparent hover:border-sakura-200'
                }`}
              >
                <MoodFace moodId={m.id} className="w-7 h-7" />
                <span className="text-[9.5px] font-extrabold mt-1 text-cocoa dark:text-twilight-text">
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Water Your Sprout (GERMAS & Isi Piringku) */}
      <section className="p-4 rounded-[28px] bg-matcha-50 dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border bloom-card">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="font-display text-base font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'home.questsHeading')}
            </h2>
            <p className="text-[11px] font-bold text-matcha-500 dark:text-matcha-300">
              {t(lang, 'home.questsProgress', {
                stage: plantLabels[plantStage],
                done: doneCount,
                total: totalQuests,
              })}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-display font-bold px-2.5 py-1 rounded-full bg-white dark:bg-twilight-soft border border-matcha-200 dark:border-twilight-border text-matcha-500 dark:text-matcha-300">
              {Math.round((doneCount / totalQuests) * 100)}%
            </span>
            <button
              type="button"
              onClick={onOpenAddQuest}
              title={t(lang, 'home.addQuestTitle')}
              className="squish-btn w-7 h-7 rounded-full bg-matcha-400 text-white font-display text-sm font-bold flex items-center justify-center shadow-sm"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-3xl bg-white/85 dark:bg-twilight-bg p-1.5 border-2 border-matcha-200/80 dark:border-twilight-border flex items-center justify-center">
            <PottedPlant stage={plantStage} />
          </div>

          <div className="flex-1 space-y-2">
            {state.quests.map((q) => (
              <div key={q.id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onToggleQuest(q.id)}
                  className={`squish-btn flex-1 text-left px-3 py-2 rounded-2xl border-2 flex items-center gap-2 transition ${
                    q.done
                      ? 'bg-matcha-200/70 dark:bg-matcha-400/25 border-matcha-400/70'
                      : 'bg-white dark:bg-twilight-bg border-matcha-200/70 dark:border-twilight-border'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      q.done
                        ? 'bg-matcha-400 text-white'
                        : 'border-2 border-matcha-300 dark:border-twilight-border'
                    }`}
                  >
                    {q.done ? '✓' : ''}
                  </span>
                  <span className={`text-xs font-bold leading-tight flex-1 ${q.done ? 'line-through opacity-75' : ''}`}>
                    {q.icon} {getQuestLabel(q, lang)}
                  </span>
                </button>
                {q.custom && (
                  <button
                    type="button"
                    onClick={() => onDeleteQuest(q.id)}
                    className="w-6 h-6 rounded-full text-[10px] font-bold text-cocoaSoft hover:text-sakura-500"
                    title={t(lang, 'home.deleteQuestTitle')}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hydration + Eco-Care */}
      <div className="grid grid-cols-2 gap-2.5">
        <section className="p-3.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-sky-200/80 dark:border-twilight-border bloom-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'home.hydrationTitle')}
            </span>
            <span className="text-[11px] font-display font-bold text-sky-500 dark:text-sky-300">
              {t(lang, 'home.hydrationCount', { cups: state.waterCups })}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-sky-100 dark:bg-twilight-bg overflow-hidden mb-2.5">
            <div
              className="h-full bg-sky-400 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (state.waterCups / 8) * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => onChangeWater(-1)}
              className="squish-btn flex-1 py-1 rounded-xl bg-sky-50 dark:bg-twilight-soft font-display text-xs font-bold text-cocoa dark:text-twilight-text"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => onChangeWater(1)}
              className="squish-btn flex-1 py-1 rounded-xl bg-sky-400 text-white font-display text-xs font-bold"
            >
              {t(lang, 'home.addCup')}
            </button>
          </div>
        </section>

        <section className="p-3.5 rounded-[24px] bg-matcha-50/70 dark:bg-twilight-card border-2 border-matcha-200/90 dark:border-twilight-border bloom-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'home.ecoTitle')}
            </span>
            <span className="text-[10.5px] font-display font-bold text-matcha-500 dark:text-matcha-300">
              {ecoCo2}kg CO₂
            </span>
          </div>
          <p className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted leading-snug mb-2">
            {t(lang, 'home.ecoDesc')}
          </p>
          <button
            type="button"
            onClick={onOpenEcoHabits}
            className="squish-btn w-full py-1.5 rounded-xl bg-matcha-400 text-white font-display text-[11px] font-bold"
          >
            {t(lang, 'home.ecoBtn', {
              done: state.ecoHabits.filter((e) => e.done).length,
              total: state.ecoHabits.length,
            })}
          </button>
        </section>
      </div>

      {/* Featured Card: Kemenkes RI & Behavioral Intelligence Curriculum */}
      {report && (
        <section className="p-4 rounded-[28px] bg-gradient-to-br from-matcha-50 via-white to-lavender-50 dark:from-twilight-card dark:via-twilight-card dark:to-twilight-soft border-2 border-matcha-200 dark:border-twilight-border bloom-card space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="px-2.5 py-0.5 rounded-full bg-matcha-100 dark:bg-matcha-400/20 font-display text-[10px] font-bold text-matcha-500 dark:text-matcha-200">
                {t(lang, 'home.curriculumBadge')}
              </span>
              <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text mt-1">
                {t(lang, 'home.curriculumTitle')}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenEducation}
              className="squish-btn px-3 py-1.5 rounded-full bg-lavender-400 text-white font-display text-[11px] font-bold shrink-0"
            >
              {t(lang, 'home.learnBtn')}
            </button>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
              <span>{t(lang, 'home.curriculumSummaryLine')}</span>
              <span className="font-display text-matcha-500 dark:text-matcha-300 shrink-0 ml-2">
                {t(lang, 'home.modulesCount', {
                  done: report.completedModulesCount,
                  total: report.totalModulesCount,
                })}
              </span>
            </div>
            <progress
              value={report.completedModulesCount}
              max={report.totalModulesCount}
              aria-label={t(lang, 'home.curriculumAria', {
                done: report.completedModulesCount,
                total: report.totalModulesCount,
              })}
              className="bloom-progress bloom-progress--matcha"
            />
          </div>
        </section>
      )}

      {/* Calm Breathing Quick Action */}
      <button
        type="button"
        onClick={onOpenBreathing}
        className="squish-btn w-full p-4 rounded-[28px] bg-gradient-to-r from-lavender-200 via-sakura-100 to-butter-100 dark:from-lavender-500/30 dark:via-sakura-400/25 dark:to-twilight-card border-2 border-b-4 border-lavender-300/80 dark:border-lavender-400/40 flex items-center justify-between gap-3 text-left bloom-card"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/80 dark:bg-twilight-bg flex items-center justify-center shadow-sm">
            <BloomyMascot moodId="cloudy" className="w-10 h-10" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
              {t(lang, 'home.breatheTitle')}
            </div>
            <div className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
              {t(lang, 'home.breatheSubtitle')}
            </div>
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-white dark:bg-twilight-bg font-display text-xs font-bold text-lavender-500 dark:text-lavender-300 shadow-sm shrink-0">
          {t(lang, 'home.breatheStart')}
        </span>
      </button>

      {/* Next Consultation Card */}
      <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border bloom-card">
        {nextSession ? (
          <>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sakura-100 dark:bg-sakura-400/20 font-display text-[11px] font-bold text-sakura-500 dark:text-sakura-200">
                <span className="w-2 h-2 rounded-full bg-sakura-400 animate-ping" />
                {t(lang, 'home.nextSessionBadge', { format: nextSession.formatLabel })}
              </span>
              <button
                type="button"
                onClick={onNavigateBooking}
                className="font-display text-[11px] font-bold text-lavender-500 dark:text-lavender-300 hover:underline"
              >
                {t(lang, 'home.manage')}
              </button>
            </div>
            <div className="flex items-center gap-3 mb-3.5">
              <TherapistAvatar avatar={therapist.avatar} className="w-12 h-12" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text truncate">
                  {nextSession.therapistName}
                </div>
                <div className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
                  {nextSession.dateLabel} · {nextSession.time}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenWaitingRoom(therapist, nextSession)}
                className="squish-btn py-2.5 rounded-full bg-lavender-100 dark:bg-twilight-soft border-b-4 border-lavender-200 dark:border-twilight-border text-cocoa dark:text-twilight-text font-display text-xs font-bold"
              >
                {t(lang, 'home.waitingRoomBtn')}
              </button>
              <button
                type="button"
                onClick={() => onOpenLiveChat(therapist)}
                className="squish-btn py-2.5 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold shadow-sm"
              >
                {t(lang, 'home.quickChatBtn')}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-2">
            <p className="font-display text-sm font-bold text-cocoa dark:text-twilight-text mb-1">
              {t(lang, 'home.noBookingTitle')}
            </p>
            <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mb-3">
              {t(lang, 'home.noBookingDesc')}
            </p>
            <button
              type="button"
              onClick={onNavigateBooking}
              className="squish-btn w-full py-2.5 rounded-full bg-sakura-400 text-white font-display text-xs font-bold border-b-4 border-sakura-500"
            >
              {t(lang, 'home.bookNowBtn')}
            </button>
          </div>
        )}
      </section>

      {/* Weekly Family Report & Plan Quota Summary */}
      {report && usage && plan && (
        <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200/80 dark:border-twilight-border bloom-card space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-display text-[10.5px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'home.familySummaryHeader', { badge: plan.badge })}
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-display text-xl font-bold text-cocoa dark:text-twilight-text">
                  {report.wellbeingScore}/100
                </span>
                <span className="text-[11px] font-bold text-matcha-500 dark:text-matcha-300">
                  {report.statusLabel}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenFamilyTab('report')}
              className="squish-btn px-3 py-2 rounded-full bg-lavender-100 dark:bg-twilight-soft font-display text-xs font-bold text-lavender-500 dark:text-lavender-200 shrink-0"
            >
              {t(lang, 'home.weeklyReportBtn')}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="p-2 rounded-2xl bg-oat dark:bg-twilight-bg">
              <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'home.sessionsQuotaLabel')}
              </div>
              <div className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                {usage.sessions.used}/
                {usage.sessions.isUnlimited ? '∞' : usage.sessions.limit}
              </div>
            </div>
            <div className="p-2 rounded-2xl bg-oat dark:bg-twilight-bg">
              <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'home.sosQuotaLabel')}
              </div>
              <div className="font-display text-xs font-bold text-rose-500 dark:text-rose-300">
                {usage.sosAlerts.used}/
                {usage.sosAlerts.isUnlimited ? '∞' : usage.sosAlerts.limit}
              </div>
            </div>
            <div className="p-2 rounded-2xl bg-oat dark:bg-twilight-bg">
              <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'home.chatQuotaLabel')}
              </div>
              <div className="font-display text-xs font-bold text-lavender-500 dark:text-lavender-300">
                {usage.chatMessages.used}/
                {usage.chatMessages.isUnlimited ? '∞' : usage.chatMessages.limit}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
