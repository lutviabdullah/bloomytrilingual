import { useEffect, useRef, useState } from 'react';
import {
  getBehavioralIntro,
  getCurriculumModules,
  getDayLabel,
  getJournalEntryDisplay,
  getJournalPrompts,
  getMoods,
} from '../data/bloomyData';
import { t } from '../i18n/translations';
import { isImeComposing } from '../utils/ime';
import MoodFace from '../components/icons/MoodFace';

const CHART_W = 300;
const CHART_H = 96;
const PAD_X = 20;
const PAD_Y = 16;

export default function JournalScreen({
  lang = 'id',
  activeTab = 'journal',
  onSelectTab,
  weeklyMoods,
  selectedChartDayIdx,
  journalSticker,
  journalFilter,
  journalEntries,
  completedModules = [],
  onSelectChartDay,
  onSelectSticker,
  onChangeFilter,
  onAddEntry,
  onToggleStar,
  onDeleteEntry,
  onOpenModule,
  onNotify,
}) {
  const [noteText, setNoteText] = useState('');
  const [trackFilter, setTrackFilter] = useState('all');
  const textareaRef = useRef(null);
  const journalPanelRef = useRef(null);
  const curriculumPanelRef = useRef(null);

  const moods = getMoods(lang);
  const prompts = getJournalPrompts(lang);
  const behavioralIntro = getBehavioralIntro(lang);
  const curriculumModules = getCurriculumModules(lang);

  useEffect(() => {
    const map = [
      { id: 'journal', ref: journalPanelRef },
      { id: 'curriculum', ref: curriculumPanelRef },
    ];
    const cleanups = map.map(({ id, ref }) => {
      const node = ref.current;
      if (!node) return () => {};
      const handler = () => onSelectTab?.(id);
      node.addEventListener('beforematch', handler);
      return () => node.removeEventListener('beforematch', handler);
    });
    return () => cleanups.forEach((fn) => fn());
  }, [onSelectTab]);

  const pts = weeklyMoods.map((m, i) => {
    const x = PAD_X + (i * (CHART_W - PAD_X * 2)) / (weeklyMoods.length - 1);
    const y = CHART_H - PAD_Y - ((m.score - 1) / 4) * (CHART_H - PAD_Y * 2);
    return {
      x,
      y,
      day: m.day,
      dayLabel: getDayLabel(m.day, lang),
      score: m.score,
      mood: m.mood || 'blooming',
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

  const selectedDay = pts[selectedChartDayIdx] || pts[pts.length - 1];
  const selectedDayMood = moods.find((m) => m.id === selectedDay.mood) || moods[0];
  const avgScore = (
    weeklyMoods.reduce((sum, item) => sum + item.score, 0) / weeklyMoods.length
  ).toFixed(1);

  const filteredEntries = journalEntries.filter((entry) => {
    if (journalFilter === 'starred') return entry.starred;
    if (journalFilter !== 'all') return entry.mood === journalFilter;
    return true;
  });

  const filteredModules = curriculumModules.filter((mod) =>
    trackFilter === 'all' ? true : mod.track === trackFilter
  );

  const completedCount = completedModules.length;
  const totalModules = curriculumModules.length;

  const handlePromptClick = (prompt) => {
    setNoteText(`${prompt} `);
    textareaRef.current?.focus();
  };

  const handleSaveNote = () => {
    const clean = noteText.trim();
    if (!clean) {
      onNotify(t(lang, 'toasts.emptyJournal'));
      textareaRef.current?.focus();
      return;
    }
    onAddEntry(clean);
    setNoteText('');
  };

  const handleTabClick = (tabId, buttonEl) => {
    onSelectTab?.(tabId);
    buttonEl?.scrollIntoView?.({
      block: 'nearest',
      inline: 'nearest',
      container: 'nearest',
    });
  };

  const journalTabs = [
    { id: 'journal', label: t(lang, 'journal.tabJournal') },
    { id: 'curriculum', label: t(lang, 'journal.tabCurriculum') },
  ];

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      <div className="px-1">
        <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
          {t(lang, 'journal.title')}
        </h1>
        <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
          {t(lang, 'journal.subtitle')}
        </p>
      </div>

      {/* Accessible 2-Tab Switcher */}
      <div
        role="tablist"
        {...{ focusgroup: 'tablist nomemory' }}
        aria-label={t(lang, 'journal.tablistAria')}
        className="bloom-tablist phone-scroll p-1.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border bloom-card"
      >
        {journalTabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`journal-tab-${tab.id}`}
              aria-selected={active}
              {...(active ? { focusgroupstart: '' } : {})}
              onClick={(e) => handleTabClick(tab.id, e.currentTarget)}
              className={`bloom-tab px-3 py-2 rounded-2xl font-display text-xs font-bold whitespace-nowrap transition-colors ${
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

      {/* TAB 1: JOURNAL & MOOD */}
      <div
        ref={journalPanelRef}
        id="journal-panel-journal"
        role="tabpanel"
        aria-labelledby="journal-tab-journal"
        hidden={activeTab !== 'journal' ? 'until-found' : undefined}
      >
        <div className="space-y-4 pt-1">
          {/* Interactive 7-Day Mood Bloom Chart */}
          <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border bloom-card">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                {t(lang, 'journal.chartTitle')}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-lavender-400/20 font-display text-[11px] font-bold text-lavender-500 dark:text-lavender-200">
                {t(lang, 'journal.avgScore', { avg: avgScore })}
              </span>
            </div>
            <div className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted mb-2">
              {selectedDay.dayLabel}:{' '}
              <span className="text-sakura-500 dark:text-sakura-300">
                {selectedDayMood.label} ({selectedDay.score}/5)
              </span>
            </div>

            <svg viewBox={`0 0 ${CHART_W} ${CHART_H + 22}`} className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="cuteAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF8FAB" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E7DCFA" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <line
                x1={PAD_X}
                y1={PAD_Y}
                x2={CHART_W - PAD_X}
                y2={PAD_Y}
                stroke="currentColor"
                className="text-sakura-200 dark:text-twilight-border"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
              <line
                x1={PAD_X}
                y1={CHART_H / 2}
                x2={CHART_W - PAD_X}
                y2={CHART_H / 2}
                stroke="currentColor"
                className="text-sakura-200 dark:text-twilight-border"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
              <line
                x1={PAD_X}
                y1={CHART_H - PAD_Y}
                x2={CHART_W - PAD_X}
                y2={CHART_H - PAD_Y}
                stroke="currentColor"
                className="text-sakura-200 dark:text-twilight-border"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />

              <path d={areaPath} fill="url(#cuteAreaGrad)" />
              <path d={smoothPath} fill="none" stroke="#FF8FAB" strokeWidth="3.2" strokeLinecap="round" />

              {pts.map((p, idx) => {
                const isSel = idx === selectedChartDayIdx;
                return (
                  <g
                    key={p.day}
                    onClick={() => onSelectChartDay(idx)}
                    className="cursor-pointer"
                  >
                    <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
                    {isSel ? (
                      <>
                        <circle cx={p.x} cy={p.y} r="9" fill="#FFD6E0" opacity="0.75" />
                        <circle cx={p.x} cy={p.y} r="5.2" fill="#FF8FAB" stroke="#FFFFFF" strokeWidth="2" />
                      </>
                    ) : (
                      <circle cx={p.x} cy={p.y} r="4.2" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="2" />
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
          </section>

          {/* Cozy Scrapbook Note Composer */}
          <section className="p-4 rounded-[28px] bg-butter-100/70 dark:bg-twilight-card border-2 border-butter-300/80 dark:border-twilight-border bloom-card space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                {t(lang, 'journal.newNoteTitle')}
              </h2>
              <div className="flex gap-1">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    title={m.label}
                    onClick={() => onSelectSticker(m.id)}
                    className={`squish-btn rounded-full p-0.5 border-2 transition ${
                      journalSticker === m.id
                        ? 'border-sakura-400 scale-110 bg-white'
                        : 'border-transparent opacity-70'
                    }`}
                  >
                    <MoodFace moodId={m.id} className="w-6 h-6" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-1.5 overflow-x-auto phone-scroll pb-0.5">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handlePromptClick(prompt)}
                  className="squish-btn px-3 py-1 rounded-full bg-white dark:bg-twilight-soft border border-butter-300 dark:border-twilight-border text-[11px] font-display font-semibold text-cocoa dark:text-butter-200 whitespace-nowrap"
                >
                  ✨ {prompt}
                </button>
              ))}
            </div>

            <textarea
              ref={textareaRef}
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (isImeComposing(e)) return;
                  handleSaveNote();
                }
              }}
              placeholder={t(lang, 'journal.notePlaceholder')}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-butter-300/70 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-sakura-400 resize-none"
            />

            <button
              type="button"
              onClick={handleSaveNote}
              className="squish-btn w-full py-2.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold shadow-sm"
            >
              {t(lang, 'journal.saveNoteBtn')}
            </button>
          </section>

          {/* Scrapbook Filter + Feed */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'journal.feedHeading', { count: filteredEntries.length })}
              </h2>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => onChangeFilter('all')}
                  className={`px-2.5 py-0.5 rounded-full font-display text-[10.5px] font-bold ${
                    journalFilter === 'all'
                      ? 'bg-sakura-400 text-white'
                      : 'bg-white dark:bg-twilight-card text-cocoaSoft'
                  }`}
                >
                  {t(lang, 'journal.filterAll')}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeFilter('starred')}
                  className={`px-2.5 py-0.5 rounded-full font-display text-[10.5px] font-bold ${
                    journalFilter === 'starred'
                      ? 'bg-butter-300 text-cocoa'
                      : 'bg-white dark:bg-twilight-card text-cocoaSoft'
                  }`}
                >
                  {t(lang, 'journal.filterStarred')}
                </button>
              </div>
            </div>

            {filteredEntries.length === 0 ? (
              <div className="p-4 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-dashed border-sakura-200 dark:border-twilight-border text-center text-xs font-bold text-cocoaSoft">
                {t(lang, 'journal.emptyEntries')}
              </div>
            ) : (
              filteredEntries.map((rawEntry, idx) => {
                const entry = getJournalEntryDisplay(rawEntry, lang);
                const m = moods.find((x) => x.id === entry.mood) || moods[0];
                const tint =
                  idx % 2 === 0
                    ? 'bg-white dark:bg-twilight-card border-sakura-200/80 dark:border-twilight-border'
                    : 'bg-lavender-50 dark:bg-twilight-card border-lavender-200/80 dark:border-twilight-border';
                return (
                  <article
                    key={entry.id}
                    className={`p-3.5 rounded-[24px] border-2 ${tint} bloom-card space-y-2 relative`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-extrabold text-cocoaSoft dark:text-twilight-muted">
                        {entry.date}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-oat dark:bg-twilight-soft border border-sakura-200/70 dark:border-twilight-border font-display text-[10.5px] font-bold">
                          <MoodFace moodId={m.id} className="w-4 h-4" />
                          <span>{m.label}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleStar(entry.id)}
                          className="text-xs"
                          title={t(lang, 'journal.starTitle')}
                        >
                          {entry.starred ? '⭐' : '☆'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(entry.id)}
                          className="text-[11px] font-bold text-cocoaSoft hover:text-sakura-500"
                          title={t(lang, 'journal.deleteTitle')}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text">
                      {entry.text}
                    </p>
                  </article>
                );
              })
            )}
          </section>
        </div>
      </div>

      {/* TAB 2: KEMENKES CURRICULUM & BEHAVIORAL INTELLIGENCE */}
      <div
        ref={curriculumPanelRef}
        id="journal-panel-curriculum"
        role="tabpanel"
        aria-labelledby="journal-tab-curriculum"
        hidden={activeTab !== 'curriculum' ? 'until-found' : undefined}
      >
        <div className="space-y-3.5 pt-1">
          {/* Explainer: Behavioral Intelligence */}
          <section className="p-4 rounded-[28px] bg-gradient-to-br from-lavender-100 via-white to-sakura-50 dark:from-twilight-card dark:via-twilight-card dark:to-twilight-soft border-2 border-lavender-200 dark:border-twilight-border bloom-card space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-twilight-bg font-display text-[10.5px] font-bold text-lavender-500 dark:text-lavender-200">
                {t(lang, 'curriculum.coreBadge')}
              </span>
              <span className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                {t(lang, 'curriculum.kemenkesTag')}
              </span>
            </div>
            <h2 className="font-display text-base font-bold text-cocoa dark:text-twilight-text">
              {behavioralIntro.title}
            </h2>
            <p className="text-[11.5px] font-semibold leading-relaxed text-cocoaSoft dark:text-twilight-muted">
              {behavioralIntro.subtitle}
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              {behavioralIntro.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="p-2 rounded-2xl bg-white/90 dark:bg-twilight-bg border border-lavender-200/70 dark:border-twilight-border text-center"
                >
                  <div className="text-base">{pillar.icon}</div>
                  <div className="font-display text-[10.5px] font-bold text-cocoa dark:text-twilight-text mt-0.5">
                    {pillar.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Overall Curriculum Progress */}
          <section className="p-3.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border bloom-card space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
                {t(lang, 'curriculum.progressLabel')}
              </span>
              <span className="font-display text-xs font-bold text-matcha-500 dark:text-matcha-300">
                {t(lang, 'curriculum.progressCount', {
                  done: completedCount,
                  total: totalModules,
                })}
              </span>
            </div>
            <progress
              value={completedCount}
              max={totalModules}
              aria-label={t(lang, 'curriculum.progressAria', {
                done: completedCount,
                total: totalModules,
              })}
              className="bloom-progress bloom-progress--matcha"
            />
          </section>

          {/* Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto phone-scroll pb-0.5">
            {[
              { id: 'all', label: t(lang, 'curriculum.filterAll', { total: totalModules }) },
              { id: 'kemenkes', label: t(lang, 'curriculum.filterKemenkes', { count: 3 }) },
              { id: 'behavioral', label: t(lang, 'curriculum.filterBehavioral', { count: 3 }) },
            ].map((pill) => {
              const active = trackFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setTrackFilter(pill.id)}
                  className={`squish-btn px-3 py-1.5 rounded-full font-display text-[11px] font-bold whitespace-nowrap border-2 transition ${
                    active
                      ? 'bg-sakura-400 text-white border-sakura-500 shadow-sm'
                      : 'bg-white dark:bg-twilight-card border-sakura-200/80 dark:border-twilight-border text-cocoa dark:text-twilight-text'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* 6 Interactive Curriculum Modules */}
          <div className="space-y-2.5">
            {filteredModules.map((mod) => {
              const done = completedModules.includes(mod.id);
              return (
                <article
                  key={mod.id}
                  className="p-3.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-sakura-200/75 dark:border-twilight-border bloom-card bloom-card-interactive space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-10 h-10 rounded-2xl bg-oat dark:bg-twilight-bg border border-sakura-200/70 dark:border-twilight-border flex items-center justify-center text-xl shrink-0">
                        {mod.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1">
                          <span
                            className={`px-2 py-0.5 rounded-full font-display text-[10px] font-bold ${
                              mod.track === 'kemenkes'
                                ? 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200'
                                : 'bg-lavender-100 dark:bg-lavender-400/20 text-lavender-500 dark:text-lavender-200'
                            }`}
                          >
                            {mod.badge}
                          </span>
                          <span className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                            · {mod.duration}
                          </span>
                        </div>
                        <h3 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text leading-snug mt-0.5">
                          {mod.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted leading-relaxed">
                    {mod.summary}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-[10px] font-bold text-cocoaSoft/80 dark:text-twilight-muted/80 truncate">
                      {mod.source}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenModule?.(mod)}
                      className={`squish-btn px-3.5 py-1.5 rounded-full font-display text-[11px] font-bold shrink-0 ${
                        done
                          ? 'bg-matcha-100 dark:bg-matcha-400/25 text-matcha-500 dark:text-matcha-200'
                          : 'bg-lavender-400 hover:bg-lavender-500 text-white border-b-2 border-lavender-500'
                      }`}
                    >
                      {done ? t(lang, 'curriculum.doneBtn') : t(lang, 'curriculum.learnBtn')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
