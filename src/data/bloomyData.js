import {
  BEHAVIORAL_INTRO_BY_LANG,
  CURRICULUM_MODULES_DATA,
  DAY_LABELS,
  EMERGENCY_HOTLINES_BY_LANG,
  FOCUS_CHIPS_DATA,
  JOURNAL_PROMPTS_BY_LANG,
  LAST_WEEK_ARCHIVE_TEXT,
  MONTH_NAMES,
  MOODS_BY_LANG,
  PAT_AFFIRMATIONS_BY_LANG,
  PLANT_LABELS_BY_LANG,
  PROFESSION_LABELS,
  QUICK_CHIPS_BY_PROFESSION,
  SEEDED_TEXTS,
  SESSION_STYLES_DATA,
  SOS_REASONS_BY_LANG,
  SUBSCRIPTION_PLANS_DATA,
  THERAPISTS_DATA,
} from '../i18n/contentData';

export const STORAGE_KEY = 'bloomy_id_app_v2';

const RENEWAL_MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const RENEWAL_MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

/** Formats a stored renewal date (e.g. '8 Jan 2027') for the active language. */
export function formatRenewalDate(raw, lang = 'id') {
  if (!raw) return '';
  const m = String(raw).match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
  if (!m) return raw;
  const [, day, mon, year] = m;
  let idx = RENEWAL_MONTHS_EN.indexOf(mon);
  if (idx < 0) idx = RENEWAL_MONTHS_ID.indexOf(mon);
  if (idx < 0) return raw;
  if (lang === 'ko') return `${year}년 ${idx + 1}월 ${Number(day)}일`;
  if (lang === 'en') return `${Number(day)} ${RENEWAL_MONTHS_EN[idx]} ${year}`;
  return `${Number(day)} ${RENEWAL_MONTHS_ID[idx]} ${year}`;
}

export function normalizeLang(lang) {
  return lang === 'en' || lang === 'ko' ? lang : 'id';
}

export function getMoods(lang = 'id') {
  return MOODS_BY_LANG[normalizeLang(lang)];
}

export function getPatAffirmations(lang = 'id') {
  return PAT_AFFIRMATIONS_BY_LANG[normalizeLang(lang)];
}

export function getPlantLabels(lang = 'id') {
  return PLANT_LABELS_BY_LANG[normalizeLang(lang)];
}

export function getJournalPrompts(lang = 'id') {
  return JOURNAL_PROMPTS_BY_LANG[normalizeLang(lang)];
}

export function resolveFocusId(val) {
  if (!val) return 'calm';
  const match = FOCUS_CHIPS_DATA.find(
    (c) =>
      c.id === val ||
      c.legacyLabel === val ||
      c.labels.id === val ||
      c.labels.en === val ||
      c.labels.ko === val
  );
  return match ? match.id : val;
}

export function getFocusChips(lang = 'id') {
  const safe = normalizeLang(lang);
  return FOCUS_CHIPS_DATA.map((c) => ({
    id: c.id,
    icon: c.icon,
    bg: c.bg,
    filter: c.filter,
    label: c.labels[safe],
  }));
}

export function getFocusLabel(focusValue, lang = 'id') {
  const safe = normalizeLang(lang);
  const id = resolveFocusId(focusValue);
  const match = FOCUS_CHIPS_DATA.find((c) => c.id === id);
  return match ? match.labels[safe] : focusValue || FOCUS_CHIPS_DATA[0].labels[safe];
}

export function resolveSessionFmt(val) {
  if (!val) return 'Video';
  const match = SESSION_STYLES_DATA.find(
    (s) =>
      s.fmt === val ||
      s.legacyLabel === val ||
      s.labels.id === val ||
      s.labels.en === val ||
      s.labels.ko === val
  );
  return match ? match.fmt : 'Video';
}

export function getSessionStyles(lang = 'id') {
  const safe = normalizeLang(lang);
  return SESSION_STYLES_DATA.map((s) => ({
    fmt: s.fmt,
    icon: s.icon,
    bg: s.bg,
    label: s.labels[safe],
    shortLabel: s.shortLabels[safe],
    desc: s.descs[safe],
  }));
}

export function getFormatLabel(fmt, lang = 'id') {
  const safe = normalizeLang(lang);
  const resolved = resolveSessionFmt(fmt);
  const match = SESSION_STYLES_DATA.find((s) => s.fmt === resolved);
  return match ? match.shortLabels[safe] : fmt;
}

export const PROFESSION_FILTERS = [
  'Semua',
  'Psikolog',
  'Psikiater',
  'Dokter Umum',
  'Ahli Gizi',
  'Dokter Gizi',
  'Tersimpan',
];

export const PROFESSION_META = {
  Psikolog: {
    icon: '🧠',
    badgeClass:
      'bg-sakura-100 dark:bg-sakura-400/20 text-sakura-500 dark:text-sakura-200 border-sakura-200 dark:border-sakura-400/40',
  },
  Psikiater: {
    icon: '🩺',
    badgeClass:
      'bg-lavender-100 dark:bg-lavender-400/20 text-lavender-500 dark:text-lavender-200 border-lavender-200 dark:border-lavender-400/40',
  },
  'Dokter Umum': {
    icon: '🏥',
    badgeClass:
      'bg-sky-100 dark:bg-sky-400/20 text-sky-600 dark:text-sky-200 border-sky-200 dark:border-sky-400/40',
  },
  'Ahli Gizi': {
    icon: '🥗',
    badgeClass:
      'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200 border-matcha-200 dark:border-matcha-400/40',
  },
  'Dokter Gizi': {
    icon: '🧬',
    badgeClass:
      'bg-butter-200 dark:bg-amber-400/20 text-amber-800 dark:text-amber-200 border-butter-300 dark:border-amber-400/40',
  },
};

export function getProfessionLabel(profKey, lang = 'id') {
  const safe = normalizeLang(lang);
  return PROFESSION_LABELS[profKey]?.[safe] || profKey;
}

export function getTherapists(lang = 'id') {
  const safe = normalizeLang(lang);
  return THERAPISTS_DATA.map((item) => {
    const loc = item.byLang[safe];
    return {
      id: item.id,
      name: item.name,
      profession: item.profession,
      professionLabel: getProfessionLabel(item.profession, safe),
      rating: item.rating,
      reviews: item.reviews,
      rate: item.rate,
      avatar: item.avatar,
      ...loc,
    };
  });
}

export function getTherapistById(therapistId, lang = 'id') {
  const list = getTherapists(lang);
  return list.find((t) => t.id === therapistId) || list[0];
}

export function getQuickChipsForProfession(profession, lang = 'id') {
  const safe = normalizeLang(lang);
  if (profession === 'Ahli Gizi' || profession === 'Dokter Gizi') {
    return QUICK_CHIPS_BY_PROFESSION.nutrition[safe];
  }
  if (profession === 'Dokter Umum') {
    return QUICK_CHIPS_BY_PROFESSION.gp[safe];
  }
  if (profession === 'Psikiater') {
    return QUICK_CHIPS_BY_PROFESSION.psychiatrist[safe];
  }
  return QUICK_CHIPS_BY_PROFESSION.psychologist[safe];
}

export const THERAPISTS = getTherapists('id');
export const MOODS = getMoods('id');

export const TIME_SLOTS = [
  '09.30 WIB',
  '11.00 WIB',
  '14.00 WIB',
  '16.30 WIB',
  '18.00 WIB',
  '19.30 WIB',
];

export const QUEST_ICONS = ['🌸', '🥗', '💧', '📖', '🧘', '🚶'];

export function getDayLabel(dayKey, lang = 'id') {
  const safe = normalizeLang(lang);
  return DAY_LABELS[safe]?.[dayKey] || dayKey;
}

export function buildNext7Days(lang = 'id') {
  const safe = normalizeLang(lang);
  const list = [];
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const months = MONTH_NAMES[safe];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const dayKey = i === 0 ? 'Hari ini' : days[d.getDay()];
    const shortDay = getDayLabel(dayKey, safe);
    const monthStr = months[d.getMonth()];
    const num = d.getDate();
    const full =
      safe === 'ko'
        ? `${shortDay} · ${monthStr} ${num}일`
        : `${shortDay}, ${num} ${monthStr}`;
    list.push({
      id: i,
      dayKey,
      shortDay,
      dateNum: num,
      month: monthStr,
      full,
    });
  }
  return list;
}

export const DATES = buildNext7Days('id');

export function getBehavioralIntro(lang = 'id') {
  return BEHAVIORAL_INTRO_BY_LANG[normalizeLang(lang)];
}

export function getCurriculumModules(lang = 'id') {
  const safe = normalizeLang(lang);
  return CURRICULUM_MODULES_DATA.map((mod) => {
    const loc = mod.byLang[safe];
    return {
      id: mod.id,
      track: mod.track,
      icon: mod.icon,
      dailyActionIcon: mod.dailyActionIcon,
      trackLabel: loc.trackLabel,
      badge: loc.badge,
      duration: loc.duration,
      title: loc.title,
      source: loc.source,
      summary: loc.summary,
      keyPoints: loc.keyPoints,
      dailyActionLabel: loc.dailyActionLabel,
      quiz: {
        question: loc.quiz.question,
        options: loc.quiz.options,
        correctIdx: mod.correctIdx,
        explanation: loc.quiz.explanation,
      },
    };
  });
}

export const CURRICULUM_MODULES = getCurriculumModules('id');

export function getSubscriptionPlans(lang = 'id') {
  const safe = normalizeLang(lang);
  return SUBSCRIPTION_PLANS_DATA.map((tier) => ({
    id: tier.id,
    monthlyPrice: tier.monthlyPrice,
    yearlyPrice: tier.yearlyPrice,
    popular: tier.popular,
    color: tier.color,
    limits: tier.limits,
    ...tier.byLang[safe],
  }));
}

export function getPlanById(planId, lang = 'id') {
  const plans = getSubscriptionPlans(lang);
  return (
    plans.find((plan) => plan.id === planId) ||
    plans.find((plan) => plan.id === 'plus') ||
    plans[0]
  );
}

export function getSosReasons(lang = 'id') {
  return SOS_REASONS_BY_LANG[normalizeLang(lang)];
}

export function getEmergencyHotlines(lang = 'id') {
  return EMERGENCY_HOTLINES_BY_LANG[normalizeLang(lang)];
}

export function getLastWeekArchive(lang = 'id') {
  const safe = normalizeLang(lang);
  const text = LAST_WEEK_ARCHIVE_TEXT[safe];
  return {
    label: text.label,
    wellbeingScore: 74,
    moodAverage: 3.4,
    questCompletionPct: 67,
    hydrationAvgCups: 5.5,
    ecoCo2Kg: 1.4,
    sessionsCount: 1,
    chatMessagesCount: 11,
    breathingMinutes: 8,
    journalCount: 3,
    completedModules: 1,
    sosCount: 0,
    moods: [
      { day: 'Sen', score: 3, mood: 'cloudy' },
      { day: 'Sel', score: 3, mood: 'cloudy' },
      { day: 'Rab', score: 4, mood: 'sunny' },
      { day: 'Kam', score: 3, mood: 'cloudy' },
      { day: 'Jum', score: 3, mood: 'cloudy' },
      { day: 'Sab', score: 4, mood: 'sunny' },
      { day: 'Min', score: 4, mood: 'sunny' },
    ],
    highlightNote: text.highlightNote,
  };
}

export const LAST_WEEK_ARCHIVE = getLastWeekArchive('id');

export function getGuardianRelationLabel(relation, lang = 'id') {
  const safe = normalizeLang(lang);
  return SEEDED_TEXTS.relations[relation]?.[safe] || relation;
}

export function getQuestLabel(quest, lang = 'id') {
  const safe = normalizeLang(lang);
  return SEEDED_TEXTS.quests[quest.id]?.[safe] || quest.label;
}

export function getEcoHabitLabel(habit, lang = 'id') {
  const safe = normalizeLang(lang);
  return SEEDED_TEXTS.ecoHabits[habit.id]?.[safe] || habit.label;
}

export function getJournalEntryDisplay(entry, lang = 'id') {
  const safe = normalizeLang(lang);
  const seed = SEEDED_TEXTS.journalEntries[entry.id]?.[safe];
  return seed ? { ...entry, date: seed.date, text: seed.text } : entry;
}

export function getSosEventDisplay(ev, lang = 'id') {
  const safe = normalizeLang(lang);
  const reasons = getSosReasons(safe);
  const reasonMatch = reasons.find((r) => r.id === ev.reasonId);
  const seed = SEEDED_TEXTS.sosEvents[ev.id]?.[safe];
  const plan = ev.planId ? getPlanById(ev.planId, safe) : null;

  let notifiedTargets = ev.notifiedTargets || [];
  if (ev.id === 'sos-seed-1') {
    if (safe === 'en') {
      notifiedTargets = ['Ibu Sari (Mom)', 'Rania Pratiwi, M.Psi., Psikolog (On-call)'];
    } else if (safe === 'ko') {
      notifiedTargets = ['Ibu Sari (엄마)', 'Rania Pratiwi, M.Psi., Psikolog (대기 상담사)'];
    }
  }

  return {
    ...ev,
    reasonLabel: reasonMatch ? reasonMatch.label : ev.reasonLabel,
    planAtTime: plan ? plan.name : ev.planAtTime,
    timestamp: seed ? seed.timestamp : ev.timestamp,
    resolvedAt: seed ? seed.resolvedAt : ev.resolvedAt,
    note: seed ? seed.note : ev.note,
    notifiedTargets,
  };
}

export function getEncouragementDisplay(note, lang = 'id') {
  if (!note) return null;
  const safe = normalizeLang(lang);
  const seed = SEEDED_TEXTS.encouragementNotes[note.id]?.[safe];
  if (!seed) return note;
  const from =
    note.id === 'pn-1'
      ? safe === 'en'
        ? 'Ibu Sari (Mom)'
        : safe === 'ko'
          ? 'Ibu Sari (엄마)'
          : note.from
      : note.from;
  return {
    ...note,
    from,
    text: seed.text,
    timestamp: seed.timestamp,
  };
}

export function getBookingDisplay(bk, lang = 'id') {
  const safe = normalizeLang(lang);
  const days = buildNext7Days(safe);
  const dateLabel =
    typeof bk.dateIdx === 'number' && days[bk.dateIdx] ? days[bk.dateIdx].full : bk.dateLabel;
  let note = bk.note;
  if (bk.id === 'b1') {
    if (safe === 'en') note = 'Emotional regulation & schoolwork check-in';
    else if (safe === 'ko') note = '감정 조절 & 학업 스트레스 체크인';
  }
  return {
    ...bk,
    dateLabel,
    formatLabel: getFormatLabel(bk.format, safe),
    note,
  };
}

export function getSentReportDisplay(item, lang = 'id') {
  const safe = normalizeLang(lang);
  const seed = SEEDED_TEXTS.sentReports[item.id]?.[safe];
  if (!seed) return item;
  const recipient =
    safe === 'en'
      ? 'Ibu Sari (Mom)'
      : safe === 'ko'
        ? 'Ibu Sari (엄마)'
        : item.recipient;
  return {
    ...item,
    sentAt: seed.sentAt,
    period: seed.period,
    recipient,
  };
}

export function createDefaultState() {
  return {
    language: 'id',
    onboarded: false,
    screen: 'onboarding',
    familyTab: 'report',
    journalTab: 'journal',
    nightMode: false,
    fullscreen: false,
    onboardingStep: 1,
    user: {
      name: 'Nadia',
      vibe: 'blooming',
      focus: 'calm',
      sessionStyle: 'Video',
    },
    streak: 7,
    waterCups: 4,
    selectedMood: 'blooming',
    quests: [
      { id: 'q1', label: 'Minum air putih (target 8 gelas)', icon: '💧', done: true },
      { id: 'q2', label: 'Porsi sayur & buah Isi Piringku', icon: '🥗', done: false },
      { id: 'q3', label: 'Napas sadar 3x & gerak 15 menit', icon: '🌬️', done: false },
    ],
    ecoHabits: [
      { id: 'e1', label: 'Pakai botol minum isi ulang', co2: 0.3, icon: '🥤', done: true },
      { id: 'e2', label: 'Jalan kaki atau bersepeda 15 mnt', co2: 0.6, icon: '🚲', done: false },
      { id: 'e3', label: 'Makan sayur & buah lokal tanpa sisa', co2: 0.8, icon: '🥗', done: false },
    ],
    completedModules: ['p3lp-kemenkes', 'bi-habit-loop'],
    favoriteTherapists: ['t1', 't4'],
    bookings: [
      {
        id: 'b1',
        therapistId: 't1',
        therapistName: 'Rania Pratiwi, M.Psi., Psikolog',
        dateIdx: 0,
        dateLabel: DATES[0].full,
        time: '16.30 WIB',
        format: 'Video',
        note: 'Check-in regulasi emosi & tugas sekolah',
      },
    ],
    therapistSearch: '',
    therapistFilter: 'Semua',
    booking: {
      therapistId: 't1',
      dateIdx: 0,
      time: '18.00 WIB',
      format: 'Video',
      note: '',
    },
    weeklyMoods: [
      { day: 'Sen', score: 3, mood: 'cloudy' },
      { day: 'Sel', score: 4, mood: 'sunny' },
      { day: 'Rab', score: 3, mood: 'cloudy' },
      { day: 'Kam', score: 2, mood: 'rainy' },
      { day: 'Jum', score: 4, mood: 'sunny' },
      { day: 'Sab', score: 5, mood: 'blooming' },
      { day: 'Hari ini', score: 5, mood: 'blooming' },
    ],
    selectedChartDayIdx: 6,
    journalSticker: 'blooming',
    journalFilter: 'all',
    journalEntries: [
      {
        id: 'j1',
        date: 'Hari ini · 09.15 WIB',
        mood: 'blooming',
        starred: true,
        text: 'Sarapan pakai telur, tempe, dan pepaya sesuai Isi Piringku, lalu tarik napas tenang 5 menit sebelum belajar.',
      },
      {
        id: 'j2',
        date: 'Kemarin · 20.40 WIB',
        mood: 'sunny',
        starred: false,
        text: 'Menyadari pemicu doomscrolling saat capek, lalu pakai teknik jeda 6 detik dan langsung tidur lebih cepat.',
      },
    ],
    sessionMessages: {},
    sos: {
      contacts: [
        {
          id: 'g1',
          name: 'Ibu Sari',
          relation: 'Ibu',
          role: 'primary',
          phone: '+62 812-3456-7890',
          email: 'sari.keluarga@bloomy.id',
        },
        {
          id: 'g2',
          name: 'Pak Budi',
          relation: 'Ayah',
          role: 'secondary',
          phone: '+62 813-9876-5432',
          email: 'budi.keluarga@bloomy.id',
        },
      ],
      shareSafeLocation: true,
      events: [
        {
          id: 'sos-seed-1',
          dayKey: 'Kam',
          timestamp: 'Kam · 21.20 WIB',
          reasonId: 'overwhelmed',
          reasonLabel: 'Panik / Kewalahan',
          severity: 'high',
          moodAtTime: 'rainy',
          note: 'Cemas menjelang ujian matematika; mempraktikkan jeda 6 detik & napas 4-7-8 sambil ditelepon Ibu.',
          notifiedTargets: ['Ibu Sari (Ibu)', 'Rania Pratiwi, M.Psi., Psikolog (On-call)'],
          locationShared: true,
          planId: 'plus',
          planAtTime: 'Bloomy Plus',
          status: 'resolved',
          resolvedAt: 'Kam · 21.42 WIB',
        },
      ],
    },
    parentMonitoring: {
      pinCode: '1234',
      locked: false,
      digestSchedule: 'Setiap Minggu · 19.00 WIB',
      encouragementNote: {
        id: 'pn-1',
        from: 'Ibu Sari (Ibu)',
        text: 'Bangga dengan streak 7 harimu, Nak! Jangan lupa minum air & tekan SOS kapan pun terasa berat 🌷',
        timestamp: 'Hari ini · 08.10 WIB',
        likedByChild: false,
      },
      permissions: {
        autoNotifyParentOnSos: true,
        escalateSosToTherapist: true,
        autoSundayDigest: true,
        lowMoodRiskAlert: true,
        hidePrivateJournalText: true,
        shareHabitsAndEco: true,
      },
      sentReports: [
        {
          id: 'rep-seed-1',
          sentAt: 'Minggu Lalu · 19.00 WIB',
          period: '30 Nov – 6 Des',
          score: 74,
          recipient: 'Ibu Sari (Ibu)',
          planName: 'Bloomy Plus',
        },
      ],
    },
    subscription: {
      planId: 'plus',
      billingCycle: 'monthly',
      renewalDate: '8 Jan 2027',
      status: 'aktif',
      usage: {
        chatMessagesThisWeek: 4,
        breathingMinutesThisWeek: 12,
        reportsExportedThisWeek: 1,
      },
    },
  };
}

export function getQuotaStatus(used, limit) {
  const safeUsed = Math.max(0, Number(used) || 0);
  if (limit === null || limit === undefined) {
    return {
      used: safeUsed,
      limit: null,
      remaining: null,
      pct: 0,
      isUnlimited: true,
      isReached: false,
      isNearLimit: false,
    };
  }
  const safeLimit = Math.max(1, limit);
  const remaining = Math.max(0, safeLimit - safeUsed);
  const pct = Math.min(100, Math.round((safeUsed / safeLimit) * 100));
  return {
    used: safeUsed,
    limit: safeLimit,
    remaining,
    pct,
    isUnlimited: false,
    isReached: safeUsed >= safeLimit,
    isNearLimit: safeUsed < safeLimit && pct >= 75,
  };
}

export function computeWeeklyUsage(state, lang = 'id') {
  const plan = getPlanById(state.subscription?.planId, lang);
  const sessionsCount = (state.bookings || []).length;
  const chatCount = state.subscription?.usage?.chatMessagesThisWeek ?? 0;
  const sosCount = (state.sos?.events || []).length;
  const reportsCount = state.subscription?.usage?.reportsExportedThisWeek ?? 0;
  const customQuestsCount = (state.quests || []).filter((q) => q.custom).length;
  const breathingMinutes = state.subscription?.usage?.breathingMinutesThisWeek ?? 0;
  const contactsCount = (state.sos?.contacts || []).length;
  const activeGuardiansCount = Math.min(plan.limits.maxGuardians, Math.max(1, contactsCount));

  return {
    plan,
    sessions: getQuotaStatus(sessionsCount, plan.limits.weeklySessions),
    chatMessages: getQuotaStatus(chatCount, plan.limits.weeklyChatMessages),
    sosAlerts: getQuotaStatus(sosCount, plan.limits.weeklySosAlerts),
    reportExports: getQuotaStatus(reportsCount, plan.limits.weeklyReportExports),
    customQuests: getQuotaStatus(customQuestsCount, plan.limits.maxCustomQuests),
    breathingMinutes,
    activeGuardiansCount,
  };
}

export function computeWeeklyParentReport(state, lang = 'id') {
  const safe = normalizeLang(lang);
  const archive = getLastWeekArchive(safe);
  const weeklyMoods = state.weeklyMoods || [];
  const moodAverage = weeklyMoods.length
    ? Number((weeklyMoods.reduce((sum, m) => sum + (m.score || 3), 0) / weeklyMoods.length).toFixed(1))
    : 3.5;

  const lowMoodDaysCount = weeklyMoods.filter((m) => (m.score || 0) <= 2).length;
  let consecutiveLow = 0;
  let hasLowMoodStreak = false;
  for (const item of weeklyMoods) {
    if ((item.score || 0) <= 2) {
      consecutiveLow += 1;
      if (consecutiveLow >= 2) hasLowMoodStreak = true;
    } else {
      consecutiveLow = 0;
    }
  }

  const quests = state.quests || [];
  const questDoneCount = quests.filter((q) => q.done).length;
  const questTotalCount = quests.length;
  const questPct = questTotalCount > 0 ? Math.round((questDoneCount / questTotalCount) * 100) : 0;
  const hydrationPct = Math.min(100, Math.round(((state.waterCups || 0) / 8) * 100));
  const ecoCo2Kg = Number(
    (state.ecoHabits || [])
      .filter((e) => e.done)
      .reduce((sum, e) => sum + e.co2, 0)
      .toFixed(1)
  );

  const completedModulesCount = (state.completedModules || []).length;
  const totalModulesCount = CURRICULUM_MODULES_DATA.length;
  const curriculumPct =
    totalModulesCount > 0 ? Math.round((completedModulesCount / totalModulesCount) * 100) : 0;

  const sosEvents = state.sos?.events || [];
  const activeSosCount = sosEvents.filter((e) => e.status === 'active').length;
  const resolvedSosCount = sosEvents.filter((e) => e.status !== 'active').length;
  const totalSosCount = sosEvents.length;

  const sosByDay = {};
  for (const ev of sosEvents) {
    const key = ev.dayKey || 'Hari ini';
    if (!sosByDay[key]) sosByDay[key] = [];
    sosByDay[key].push(getSosEventDisplay(ev, safe));
  }

  const moodScorePart = 10 + (moodAverage / 5) * 44;
  const streakPart = Math.min(14, (state.streak || 0) * 2);
  const questPart = (questPct / 100) * 13;
  const hydrationPart = (hydrationPct / 100) * 9;
  const careEngagementPart =
    ((state.bookings?.length || 0) > 0 ? 3 : 0) +
    Math.min(2, (state.journalEntries?.length || 0) * 1) +
    Math.min(2, completedModulesCount * 1) +
    Math.min(3, ecoCo2Kg * 3);

  const rawScore = Math.round(
    moodScorePart + streakPart + questPart + hydrationPart + careEngagementPart
  );
  const sosPenalty = activeSosCount > 0 ? 18 : 0;
  const wellbeingScore = Math.max(0, Math.min(100, rawScore - sosPenalty));
  const deltaVsLastWeek = wellbeingScore - archive.wellbeingScore;

  const childName = state.user?.name || 'Nadia';

  let statusLevel = 'calm';
  let statusLabel =
    safe === 'en' ? 'Steady & Calm' : safe === 'ko' ? '안정적인 상태' : 'Kondisi Tenang';
  if (activeSosCount > 0) {
    statusLevel = 'alert';
    statusLabel = safe === 'en' ? 'SOS Active' : safe === 'ko' ? 'SOS 진행 중' : 'SOS Aktif';
  } else if (hasLowMoodStreak || lowMoodDaysCount >= 2 || totalSosCount > 0) {
    statusLevel = 'attention';
    statusLabel =
      safe === 'en'
        ? 'Warm Check-In Needed'
        : safe === 'ko'
          ? '따뜻한 안부 확인 필요'
          : 'Perlu Sapaan Hangat';
  }

  const parentRecommendations = [];
  if (activeSosCount > 0) {
    parentRecommendations.push(
      safe === 'en'
        ? 'An active SOS alert is open — call calmly right away or launch Priority Psychologist Chat.'
        : safe === 'ko'
          ? '진행 중인 SOS 알림이 있습니다 — 차분히 자녀에게 연락하거나 대기 심리상담사 우선 채팅을 열어주세요.'
          : 'Ada SOS aktif saat ini — segera hubungi anak dengan tenang atau mulai Chat Prioritas bersama Psikolog.'
    );
  } else if (totalSosCount > 0) {
    const latestSos = getSosEventDisplay(sosEvents[0], safe);
    const dayLbl = getDayLabel(latestSos.dayKey || 'Hari ini', safe);
    parentRecommendations.push(
      safe === 'en'
        ? `Appreciate ${childName} and share a gentle talk about "${latestSos.reasonLabel}" from ${dayLbl} (now resolved).`
        : safe === 'ko'
          ? `${dayLbl === "오늘" ? "오늘" : `${dayLbl}요일`} "${latestSos.reasonLabel}" SOS 상황(조치 완료)에 대해 따뜻하게 격려하고 편안한 대화를 나눠보세요.`
          : `Berikan apresiasi & obrolan santai terkait kejadian "${latestSos.reasonLabel}" pada ${dayLbl} (sudah tertangani).`
    );
  }

  if (hasLowMoodStreak || lowMoodDaysCount >= 2) {
    parentRecommendations.push(
      safe === 'en'
        ? `${lowMoodDaysCount} low/tired mood days detected — lower evening screen glare and practice P3LP (Look, Listen, Link).`
        : safe === 'ko'
          ? `저조·피로한 날이 ${lowMoodDaysCount}일 감지되었어요 — 취침 전 화면 사용을 줄이고 P3LP(살피기·듣기·연결)를 실천해 주세요.`
          : `Terdeteksi ${lowMoodDaysCount} hari suasana hati sendu/lelah — bantu kurangi paparan gawai malam & terapkan P3LP (Lihat, Dengar, Hubungkan).`
    );
  }

  if (questPct < 60) {
    parentRecommendations.push(
      safe === 'en'
        ? `GERMAS & Isi Piringku quests are at ${questPct}% — share a fresh veggie meal or hydration break together.`
        : safe === 'ko'
          ? `GERMAS 및 내 접시 채우기 달성률이 ${questPct}%입니다 — 채소·과일 식사나 물 한 잔 마시기를 함께 실천해 보세요.`
          : `Quest GERMAS & Isi Piringku berada di ${questPct}% — ajak makan sayur & buah bersama atau ingatkan minum air.`
    );
  } else {
    parentRecommendations.push(
      safe === 'en'
        ? `Praise ${childName}'s steady effort (${state.streak || 0}-day streak) using Behavioral Intelligence Process Praise.`
        : safe === 'ko'
          ? `행동지능 과정 칭찬(Process Praise)으로 ${childName} 님의 꾸준한 노력(${state.streak || 0}일 연속)을 격려해 주세요.`
          : `Puji proses & konsistensi ${childName} (streak ${state.streak || 0} hari) sesuai prinsip Behavioral Intelligence.`
    );
  }

  if (completedModulesCount < totalModulesCount) {
    parentRecommendations.push(
      safe === 'en'
        ? `${completedModulesCount}/${totalModulesCount} Kemenkes & Behavioral Intelligence modules completed so far.`
        : safe === 'ko'
          ? `현재 Kemenkes 보건부 & 행동지능 커리큘럼 ${completedModulesCount}/${totalModulesCount}개 모듈을 완료했어요.`
          : `Sudah ${completedModulesCount}/${totalModulesCount} modul Kurikulum Kemenkes & Behavioral Intelligence selesai.`
    );
  }

  return {
    wellbeingScore,
    deltaVsLastWeek,
    moodAverage,
    lowMoodDaysCount,
    hasLowMoodStreak,
    questDoneCount,
    questTotalCount,
    questPct,
    hydrationPct,
    ecoCo2Kg,
    completedModulesCount,
    totalModulesCount,
    curriculumPct,
    activeSosCount,
    resolvedSosCount,
    totalSosCount,
    statusLevel,
    statusLabel,
    parentRecommendations: parentRecommendations.slice(0, 3),
    sosByDay,
  };
}

export function formatWeeklyReportText(state, report, plan, usage, lang = 'id') {
  const safe = normalizeLang(lang);
  const childName = state.user?.name || 'Nadia';
  const focusLabel = getFocusLabel(state.user?.focus, safe);
  const primaryGuardian = state.sos?.contacts?.[0];
  const hideText = state.parentMonitoring?.permissions?.hidePrivateJournalText ?? true;
  const shareHabits = state.parentMonitoring?.permissions?.shareHabitsAndEco ?? true;
  const deltaStr =
    report.deltaVsLastWeek >= 0 ? `+${report.deltaVsLastWeek}` : `${report.deltaVsLastWeek}`;
  const rawEvents = state.sos?.events || [];

  const guardianText = primaryGuardian
    ? `${primaryGuardian.name} (${getGuardianRelationLabel(primaryGuardian.relation, safe)})`
    : safe === 'en'
      ? 'Primary Guardian'
      : safe === 'ko'
        ? '주 보호자'
        : 'Wali Utama';

  if (safe === 'en') {
    const sosLines = rawEvents.length
      ? rawEvents
          .map((ev) => {
            const disp = getSosEventDisplay(ev, safe);
            return `  - [${disp.status === 'active' ? 'ACTIVE' : 'RESOLVED'}] ${disp.timestamp}: ${disp.reasonLabel} (Notified: ${(disp.notifiedTargets || []).join(', ')})`;
          })
          .join('\n')
      : '  - No SOS alerts this week.';

    return [
      'BLOOMY FAMILY WEEKLY REPORT (INDONESIA)',
      `Child: ${childName} · Focus: ${focusLabel}`,
      `Guardian: ${guardianText}`,
      `Plan: ${plan.name} (${plan.monthlyPrice}${plan.period})`,
      '----------------------------------------',
      `Wellbeing Index: ${report.wellbeingScore}/100 (${deltaStr} vs last week) · Status: ${report.statusLabel}`,
      `7-Day Mood Average: ${report.moodAverage}/5 · Low/Tired Days: ${report.lowMoodDaysCount}`,
      shareHabits
        ? `GERMAS & Isi Piringku: ${report.questDoneCount}/${report.questTotalCount} (${report.questPct}%) · Hydration: ${state.waterCups}/8 cups · Eco CO2: ${report.ecoCo2Kg} kg`
        : 'Quests & Eco Details: Hidden per family privacy settings',
      `Kemenkes & Behavioral IQ Curriculum: ${report.completedModulesCount}/${report.totalModulesCount} modules (${report.curriculumPct}%)`,
      `Care Activity: ${(state.bookings || []).length} bookings · ${usage.chatMessages.used} chat msgs · ${usage.breathingMinutes} min calm breathing`,
      `Journal Reflections: ${(state.journalEntries || []).length} entries (${hideText ? 'Private text kept confidential' : 'Shared with parents'})`,
      '----------------------------------------',
      `SOS Safety Log (${report.totalSosCount} total · ${report.activeSosCount} active):`,
      sosLines,
      '----------------------------------------',
      'Weekly Plan Quota Usage:',
      `  - Specialist Sessions: ${usage.sessions.used}/${usage.sessions.isUnlimited ? 'Unlimited' : usage.sessions.limit}`,
      `  - Priority SOS Alerts: ${usage.sosAlerts.used}/${usage.sosAlerts.isUnlimited ? 'Unlimited' : usage.sosAlerts.limit}`,
      `  - Private Chat Msgs: ${usage.chatMessages.used}/${usage.chatMessages.isUnlimited ? 'Unlimited' : usage.chatMessages.limit}`,
      `  - Weekly Report Exports: ${usage.reportExports.used}/${usage.reportExports.isUnlimited ? 'Unlimited' : usage.reportExports.limit}`,
    ].join('\n');
  }

  if (safe === 'ko') {
    const sosLines = rawEvents.length
      ? rawEvents
          .map((ev) => {
            const disp = getSosEventDisplay(ev, safe);
            return `  - [${disp.status === 'active' ? '진행 중' : '조치 완료'}] ${disp.timestamp}: ${disp.reasonLabel} (전달 대상: ${(disp.notifiedTargets || []).join(', ')})`;
          })
          .join('\n')
      : '  - 이번 주 발생한 SOS 알림이 없습니다.';

    return [
      'BLOOMY 가족 주간 리포트 (인도네시아)',
      `자녀: ${childName} · 집중 목표: ${focusLabel}`,
      `보호자: ${guardianText}`,
      `요금제: ${plan.name} (${plan.monthlyPrice}${plan.period})`,
      '----------------------------------------',
      `주간 웰빙 지수: ${report.wellbeingScore}/100 (지난주 대비 ${deltaStr}) · 상태: ${report.statusLabel}`,
      `7일 평균 기분: ${report.moodAverage}/5 · 우울/피곤 일수: ${report.lowMoodDaysCount}일`,
      shareHabits
        ? `GERMAS & Isi Piringku: ${report.questDoneCount}/${report.questTotalCount} (${report.questPct}%) · 수분: ${state.waterCups}/8잔 · 에코 CO2: ${report.ecoCo2Kg} kg`
        : '퀘스트 & 에코 상세: 가족 프라이버시 설정에 따라 비공개',
      `Kemenkes & 행동지능 교육: ${report.completedModulesCount}/${report.totalModulesCount}개 모듈 (${report.curriculumPct}%)`,
      `상담 및 케어 활동: 예약 ${(state.bookings || []).length}건 · 채팅 ${usage.chatMessages.used}건 · 호흡 훈련 ${usage.breathingMinutes}분`,
      `성찰 일기: ${(state.journalEntries || []).length}건 (${hideText ? '본문 비공개 보호 중' : '부모와 공유됨'})`,
      '----------------------------------------',
      `SOS 안전 로그 (총 ${report.totalSosCount}건 · 진행 중 ${report.activeSosCount}건):`,
      sosLines,
      '----------------------------------------',
      '주간 요금제 한도 사용량:',
      `  - 전문가 상담 세션: ${usage.sessions.used}/${usage.sessions.isUnlimited ? '무제한' : usage.sessions.limit}`,
      `  - 우선 SOS 알림: ${usage.sosAlerts.used}/${usage.sosAlerts.isUnlimited ? '무제한' : usage.sosAlerts.limit}`,
      `  - 개인 상담 채팅: ${usage.chatMessages.used}/${usage.chatMessages.isUnlimited ? '무제한' : usage.chatMessages.limit}`,
      `  - 주간 리포트 내보내기: ${usage.reportExports.used}/${usage.reportExports.isUnlimited ? '무제한' : usage.reportExports.limit}`,
    ].join('\n');
  }

  const sosLines = rawEvents.length
    ? rawEvents
        .map((ev) => {
          const disp = getSosEventDisplay(ev, 'id');
          return `  - [${disp.status === 'active' ? 'AKTIF' : 'TERTANGANI'}] ${disp.timestamp}: ${disp.reasonLabel} (Diteruskan ke: ${(disp.notifiedTargets || []).join(', ')})`;
        })
        .join('\n')
    : '  - Tidak ada alert SOS pada minggu ini.';

  return [
    'LAPORAN MINGGUAN KELUARGA BLOOMY (INDONESIA)',
    `Anak: ${childName} · Fokus: ${focusLabel}`,
    `Wali: ${guardianText}`,
    `Paket: ${plan.name} (${plan.monthlyPrice}${plan.period})`,
    '----------------------------------------',
    `Indeks Kesejahteraan: ${report.wellbeingScore}/100 (${deltaStr} vs minggu lalu) · Status: ${report.statusLabel}`,
    `Rata-rata Mood 7 Hari: ${report.moodAverage}/5 · Hari Sendu/Lelah: ${report.lowMoodDaysCount}`,
    shareHabits
      ? `GERMAS & Isi Piringku: ${report.questDoneCount}/${report.questTotalCount} (${report.questPct}%) · Hidrasi: ${state.waterCups}/8 gelas · Eco CO2: ${report.ecoCo2Kg} kg`
      : 'Detail Quest & Eco: Disembunyikan sesuai privasi keluarga',
    `Kurikulum Kemenkes & Behavioral IQ: ${report.completedModulesCount}/${report.totalModulesCount} modul (${report.curriculumPct}%)`,
    `Aktivitas Konsultasi: ${(state.bookings || []).length} jadwal · ${usage.chatMessages.used} pesan chat · ${usage.breathingMinutes} mnt napas sadar`,
    `Catatan Refleksi: ${(state.journalEntries || []).length} catatan (${hideText ? 'Teks pribadi dijaga privat' : 'Dibagikan ke orang tua'})`,
    '----------------------------------------',
    `Log Keamanan SOS (${report.totalSosCount} total · ${report.activeSosCount} aktif):`,
    sosLines,
    '----------------------------------------',
    'Pemakaian Kuota Mingguan Paket:',
    `  - Sesi Tenaga Ahli: ${usage.sessions.used}/${usage.sessions.isUnlimited ? 'Tanpa Batas' : usage.sessions.limit}`,
    `  - Alert SOS Prioritas: ${usage.sosAlerts.used}/${usage.sosAlerts.isUnlimited ? 'Tanpa Batas' : usage.sosAlerts.limit}`,
    `  - Pesan Chat Pribadi: ${usage.chatMessages.used}/${usage.chatMessages.isUnlimited ? 'Tanpa Batas' : usage.chatMessages.limit}`,
    `  - Ekspor Laporan Mingguan: ${usage.reportExports.used}/${usage.reportExports.isUnlimited ? 'Tanpa Batas' : usage.reportExports.limit}`,
  ].join('\n');
}

export function getGreeting(lang = 'id') {
  const safe = normalizeLang(lang);
  const h = new Date().getHours();
  if (safe === 'en') {
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }
  if (safe === 'ko') {
    if (h < 11) return '좋은 아침이에요';
    if (h < 17) return '편안한 오후예요';
    return '따뜻한 저녁이에요';
  }
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
}

export function generateCompanionReply(userText, userName, therapist, lang = 'id') {
  const safe = normalizeLang(lang);
  const lower = userText.toLowerCase();
  const profession = therapist?.profession || 'Psikolog';
  const name =
    userName || (safe === 'en' ? 'Friend' : safe === 'ko' ? '친구' : 'Sahabat');

  if (profession === 'Ahli Gizi' || profession === 'Dokter Gizi') {
    if (
      /makan|piring|manis|gula|lapar|gizi|eat|meal|plate|sugar|hungry|diet|식단|접시|설탕|단|당|영양|배고/.test(
        lower
      )
    ) {
      if (safe === 'en') {
        return `Thank you for sharing, ${name}! Try Indonesia’s Isi Piringku rule: ½ plate vegetables & fruit, ¼ carbs, ¼ protein, and keep sugar under 4 tbsp/day 🥗`;
      }
      if (safe === 'ko') {
        return `이야기해 줘서 고마워요, ${name} 님! Kemenkes Isi Piringku 원칙(접시의 ½ 채소·과일, ¼ 탄수화물, ¼ 단백질)과 하루 설탕 4큰술(G4-G1-L5) 제한을 함께 실천해 봐요 🥗`;
      }
      return `Terima kasih sudah cerita, ${name}! Coba pakai patokan Isi Piringku Kemenkes: ½ piring sayur & buah, ¼ karbohidrat, ¼ lauk protein, dan batasi gula maks 4 sdm/hari ya 🥗`;
    }
    if (
      /lelah|pusing|anemia|lemas|fokus|tired|dizzy|fatigue|focus|피곤|어지|빈혈|집중/.test(
        lower
      )
    ) {
      if (safe === 'en') {
        return `Low energy often connects with mild dehydration or iron needs. Aim for 8 glasses of water and steady protein today, ${name} 🧬`;
      }
      if (safe === 'ko') {
        return `${name} 님, 피로감이나 집중력 저하는 수분 부족이나 철분 결핍과 연결되는 경우가 많아요. 오늘 물 8잔과 균형 잡힌 단백질을 챙겨 보세요 🧬`;
      }
      return `Rasa lelah sering berkaitan dengan kurang hidrasi atau zat besi. Pastikan minum 8 gelas air putih dan cukup protein hewani/nabati ya, ${name} 🧬`;
    }
    if (safe === 'en') {
      return `Happy to plan healthy meals with you, ${name}! Share what you had for breakfast or lunch so we can tune your G4-G1-L5 balance together 🍽️`;
    }
    if (safe === 'ko') {
      return `${name} 님의 건강한 식단을 함께 조율할게요! 오늘 아침이나 점심에 드신 메뉴를 알려주시면 G4-G1-L5 균형을 같이 살펴봐요 🍽️`;
    }
    return `Siap bantu atur pola makan sehat, ${name}! Ceritakan menu makan pagi atau siangmu hari ini supaya kita evaluasi bareng prinsip G4-G1-L5 🍽️`;
  }

  if (profession === 'Dokter Umum') {
    if (
      /pusing|maag|perut|demam|lemas|headache|stomach|fever|dizzy|두통|속쓰림|위장|복통|열|피로/.test(
        lower
      )
    ) {
      if (safe === 'en') {
        return `I hear you, ${name}—headaches or stomach discomfort can flare up with stress or missed meals. You can also drop by Indonesia’s Free Health Screening (CKG) at a nearby Puskesmas 🩺`;
      }
      if (safe === 'ko') {
        return `${name} 님, 스트레스나 수면 부족이 겹치면 두통이나 위장 불편감이 잦아질 수 있어요. 가까운 보건소(Puskesmas)의 Kemenkes 무료건강검진(CKG)도 꼭 활용해 보세요 🩺`;
      }
      return `Baik ${name}, keluhan fisik seperti maag atau pusing kadang ikut terpicu stres atau kurang istirahat. Cek juga layanan Cek Kesehatan Gratis (CKG) di Puskesmas terdekat ya 🩺`;
    }
    if (safe === 'en') {
      return `Hello ${name}, I’m ready to help screen physical or mind-body symptoms. How long have you been noticing this discomfort? 🏥`;
    }
    if (safe === 'ko') {
      return `안녕하세요 ${name} 님, 신체 증상과 스트레스성 반응을 함께 살펴드릴게요. 불편감이 시작된 지는 얼마나 되었나요? 🏥`;
    }
    return `Halo ${name}, saya siap bantu skrining keluhan fisik maupun psikosomatis. Sudah berapa lama keluhannya dirasakan? 🏥`;
  }

  if (profession === 'Psikiater') {
    if (
      /tidur|insomnia|gelisah|panik|jantung|sleep|restless|panic|racing|수면|잠|초조|공황|심장|두근/.test(
        lower
      )
    ) {
      if (safe === 'en') {
        return `I understand how draining insomnia and nighttime panic feel, ${name}. Let’s track your 7-day sleep rhythm and relaxation steps together before a full clinical visit 🌙`;
      }
      if (safe === 'ko') {
        return `${name} 님, 불면이나 야간 불안이 얼마나 지치게 하는지 잘 알고 있어요. 본격적인 진료 전 지난 7일간의 수면 패턴과 이완 루틴을 함께 점검해 봐요 🌙`;
      }
      return `Saya mengerti betapa melelahkannya saat sulit tidur atau panik, ${name}. Mari kita evaluasi pola tidur 7 hari terakhir dan teknik relaksasi sebelum menjadwalkan konsultasi penuh 🌙`;
    }
    if (safe === 'en') {
      return `Thank you for opening up, ${name}. We can gently review your mood intensity and safe clinical support options together 🩺`;
    }
    if (safe === 'ko') {
      return `솔직한 이야기를 들려주셔서 고마워요, ${name} 님. 기분 변화의 강도와 안전한 임상 치료·관리 방향을 차분히 함께 논의해 봐요 🩺`;
    }
    return `Terima kasih sudah terbuka kepada saya, ${name}. Kita bisa bahas intensitas gejala suasana hati maupun opsi penanganan klinis yang aman untukmu 🩺`;
  }

  if (
    /cemas|khawatir|stres|panik|kewalahan|anxious|anxiety|stress|panic|overwhelm|불안|걱정|스트레스|공황|압도/.test(
      lower
    )
  ) {
    if (safe === 'en') {
      return `I hear how heavy that feels right now, ${name}. Let’s try a Behavioral Intelligence 6-second pause together: exhale slowly and name 1 safe thing around you 🌸`;
    }
    if (safe === 'ko') {
      return `지금 마음이 얼마나 버거운지 느껴져요, ${name} 님. 행동지능의 ‘6초 멈춤’을 함께 해봐요: 천천히 숨을 내쉬고 주변에서 안전한 물건 1가지를 떠올려 볼까요 🌸`;
    }
    return `Aku dengar betapa beratnya perasaan itu sekarang, ${name}. Yuk pakai jeda 6 detik Behavioral Intelligence: tarik napas pelan dan sebutkan 1 hal aman di sekitarmu 🌸`;
  }

  if (
    /capek|lelah|tidur|burnout|tired|exhaust|sleep|rest|지치|피곤|잠|번아웃|쉬/.test(
      lower
    )
  ) {
    if (safe === 'en') {
      return `Your body is asking kindly for real rest, ${name}. What is 1 small task you can set aside tonight so you can recharge in peace? 🌙`;
    }
    if (safe === 'ko') {
      return `${name} 님의 몸과 마음이 진심 어린 휴식을 요청하고 있어요. 오늘 밤 편히 쉬기 위해 내일로 미뤄도 괜찮은 작은 일 1가지는 무엇일까요? 🌙`;
    }
    return `Tubuhmu sedang memberi sinyal butuh istirahat yang tulus, ${name}. Mana 1 tugas kecil yang bisa ditunda malam ini supaya kamu bisa beristirahat? 🌙`;
  }

  if (
    /menang|senang|berhasil|senyum|syukur|win|happy|smile|proud|성취|기쁘|행복|미소|감사/.test(
      lower
    )
  ) {
    if (safe === 'en') {
      return `Way to go, ${name}! Celebrating small wins wires your brain to reinforce positive habits and calm confidence ✨`;
    }
    if (safe === 'ko') {
      return `정말 멋져요, ${name} 님! 작은 성취를 축하하는 습관이 뇌의 긍정적 행동 루프와 자신감을 단단하게 길러줍니다 ✨`;
    }
    return `Keren sekali, ${name}! Merayakan kemenangan kecil membantu otak memperkuat pola perilaku positif dan rasa percaya diri ✨`;
  }

  if (safe === 'en') {
    return `Thank you for sharing honestly, ${name}. Breathe softly—you never have to carry everything on your own today 🍵`;
  }
  if (safe === 'ko') {
    return `따뜻하게 마음 나눠주셔서 고마워요, ${name} 님. 천천히 숨 쉬세요—오늘은 모든 무게를 혼자 짊어지지 않아도 괜찮아요 🍵`;
  }
  return `Terima kasih sudah berbagi cerita, ${name}. Tarik napas lembut ya—kamu tidak harus menanggung semuanya sendirian hari ini 🍵`;
}
