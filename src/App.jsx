import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildNext7Days,
  computeWeeklyParentReport,
  computeWeeklyUsage,
  createDefaultState,
  getCurriculumModules,
  getGuardianRelationLabel,
  getMoods,
  getPlanById,
  getTherapistById,
  getTherapists,
  normalizeLang,
} from './data/bloomyData';
import { LANGUAGES, t } from './i18n/translations';
import { clearState, loadState, saveState } from './utils/storage';
import DesktopHeader from './components/layout/DesktopHeader';
import StatusBar from './components/layout/StatusBar';
import BottomNav from './components/layout/BottomNav';
import PetalConfetti from './components/feedback/PetalConfetti';
import Toast from './components/feedback/Toast';
import ModalSheet from './components/feedback/ModalSheet';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import TherapistsScreen from './screens/TherapistsScreen';
import BookingScreen from './screens/BookingScreen';
import JournalScreen from './screens/JournalScreen';
import FamilyScreen from './screens/FamilyScreen';
import ProfileModal from './components/modals/ProfileModal';
import AddQuestModal from './components/modals/AddQuestModal';
import EcoHabitsModal from './components/modals/EcoHabitsModal';
import BreathingModal from './components/modals/BreathingModal';
import WaitingRoomModal from './components/modals/WaitingRoomModal';
import LiveChatModal from './components/modals/LiveChatModal';
import TherapistDetailModal from './components/modals/TherapistDetailModal';
import TicketConfirmedModal from './components/modals/TicketConfirmedModal';
import SosModal from './components/modals/SosModal';
import WeeklyReportPreviewModal from './components/modals/WeeklyReportPreviewModal';
import CurriculumModuleModal from './components/modals/CurriculumModuleModal';

const PETAL_COLORS = ['#FFD6E0', '#FF8FAB', '#CBEAD3', '#E7DCFA', '#FFF2B2', '#A78BFA'];

function getTodayPrefix(lang) {
  if (lang === 'en') return 'Today';
  if (lang === 'ko') return '오늘';
  return 'Hari ini';
}

function getJustNowPrefix(lang) {
  if (lang === 'en') return 'Just now';
  if (lang === 'ko') return '방금 전';
  return 'Baru saja';
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeModal, setActiveModal] = useState(null);
  const [sosCountdownActive, setSosCountdownActive] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });
  const [petals, setPetals] = useState([]);

  const viewportRef = useRef(null);
  const toastTimerRef = useRef(null);

  const lang = normalizeLang(state.language);
  const plan = getPlanById(state.subscription?.planId, lang);
  const usage = computeWeeklyUsage(state, lang);
  const report = computeWeeklyParentReport(state, lang);
  const activeSos = (state.sos?.events || []).find((ev) => ev.status === 'active') || null;
  const hasActiveSos = Boolean(activeSos);
  const encouragementNote = state.parentMonitoring?.encouragementNote || null;

  // Persist state to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync <html lang> and document title with active language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t(lang, 'docTitle');
  }, [lang]);

  // Apply night mode & meta theme-color
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.nightMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.nightMode ? '#231C2E' : '#FFFDF7');
    }
  }, [state.nightMode]);

  // Apply fullscreen preview mode
  useEffect(() => {
    document.body.classList.toggle('app-fullscreen', state.fullscreen);
    return () => {
      document.body.classList.remove('app-fullscreen');
    };
  }, [state.fullscreen]);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2500);
  }, []);

  const triggerPetalConfetti = useCallback(() => {
    const batchId = Date.now();
    const batch = Array.from({ length: 26 }, (_, i) => ({
      id: `${batchId}-${i}`,
      left: Math.random() * 94 + 3,
      size: Math.random() * 9 + 9,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
      drift: (Math.random() - 0.5) * 110,
      spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 220),
      dur: `${(1.9 + Math.random() * 1.3).toFixed(2)}s`,
    }));
    setPetals((prev) => [...prev, ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((p) => p.id));
      setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 3400);
  }, []);

  const handleChangeLanguage = useCallback(
    (nextLang) => {
      const normalized = normalizeLang(nextLang);
      if (normalized === lang) return;
      setState((prev) => ({ ...prev, language: normalized }));
      const langMeta = LANGUAGES.find((l) => l.id === normalized) || LANGUAGES[0];
      showToast(
        t(normalized, 'toasts.langChanged', {
          nativeName: langMeta.nativeName,
          flag: langMeta.flag,
        })
      );
    },
    [lang, showToast]
  );

  const handleCycleLanguage = useCallback(() => {
    const idx = LANGUAGES.findIndex((l) => l.id === lang);
    const next = LANGUAGES[(idx + 1) % LANGUAGES.length];
    handleChangeLanguage(next.id);
  }, [lang, handleChangeLanguage]);

  const navigate = useCallback((screenName) => {
    setState((prev) => ({ ...prev, screen: screenName }));
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
  }, []);

  const openFamilyTab = useCallback((tab = 'report') => {
    setSosCountdownActive(false);
    setActiveModal(null);
    setState((prev) => ({ ...prev, screen: 'family', familyTab: tab }));
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
  }, []);

  const openEducationTab = useCallback(() => {
    setSosCountdownActive(false);
    setActiveModal(null);
    setState((prev) => ({ ...prev, screen: 'journal', journalTab: 'curriculum' }));
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
  }, []);

  const openSosModal = useCallback(() => {
    setSosCountdownActive(false);
    setActiveModal({ type: 'sos' });
  }, []);

  const closeModal = useCallback(() => {
    setSosCountdownActive(false);
    setActiveModal(null);
  }, []);

  const toggleNightMode = useCallback(() => {
    setState((prev) => ({ ...prev, nightMode: !prev.nightMode }));
  }, []);

  // --- Onboarding Handlers ---
  const handleOnboardingNameChange = (name) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, name } }));
  };

  const handleOnboardingVibe = (moodId) => {
    const moods = getMoods(lang);
    const mood = moods.find((x) => x.id === moodId);
    setState((prev) => {
      const weeklyMoods = prev.weeklyMoods.map((item, idx) =>
        idx === prev.weeklyMoods.length - 1 && mood
          ? { ...item, score: mood.score, mood: mood.id }
          : item
      );
      return {
        ...prev,
        selectedMood: moodId,
        user: { ...prev.user, vibe: moodId },
        weeklyMoods,
      };
    });
  };

  const handleOnboardingFocus = (focus, filter) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, focus },
      therapistFilter: filter,
    }));
  };

  const handleOnboardingStyle = (sessionStyle, fmt) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, sessionStyle },
      booking: { ...prev.booking, format: fmt },
      bookings: prev.bookings.map((bk, idx) =>
        idx === 0 ? { ...bk, format: fmt } : bk
      ),
    }));
  };

  const handleOnboardingPrev = () => {
    setState((prev) => ({
      ...prev,
      onboardingStep: Math.max(1, prev.onboardingStep - 1),
    }));
  };

  const handleOnboardingNext = () => {
    if (state.onboardingStep < 3) {
      setState((prev) => ({ ...prev, onboardingStep: prev.onboardingStep + 1 }));
    } else {
      const finalName = state.user.name.trim() || 'Nadia';
      setState((prev) => ({
        ...prev,
        onboarded: true,
        screen: 'home',
        user: { ...prev.user, name: finalName },
      }));
      triggerPetalConfetti();
      showToast(t(lang, 'toasts.welcome', { name: finalName }));
      if (viewportRef.current) viewportRef.current.scrollTop = 0;
    }
  };

  const handleOnboardingSkip = () => {
    setState((prev) => ({ ...prev, onboarded: true, screen: 'home' }));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  // --- Home Handlers ---
  const handleSelectMood = (moodId) => {
    const moods = getMoods(lang);
    const mood = moods.find((x) => x.id === moodId);
    setState((prev) => {
      const weeklyMoods = prev.weeklyMoods.map((item, idx) =>
        idx === prev.weeklyMoods.length - 1 && mood
          ? { ...item, score: mood.score, mood: mood.id }
          : item
      );
      return {
        ...prev,
        selectedMood: moodId,
        journalSticker: moodId,
        weeklyMoods,
      };
    });
    if (mood) showToast(t(lang, 'toasts.moodUpdated', { label: mood.label }));
  };

  const handleToggleQuest = (questId) => {
    const target = state.quests.find((q) => q.id === questId);
    if (!target) return;
    const nextDone = !target.done;
    const updatedQuests = state.quests.map((q) =>
      q.id === questId ? { ...q, done: nextDone } : q
    );
    const completedAll = nextDone && updatedQuests.every((q) => q.done);

    setState((prev) => ({
      ...prev,
      quests: updatedQuests,
      streak: completedAll ? prev.streak + 1 : prev.streak,
    }));

    if (completedAll) {
      triggerPetalConfetti();
      showToast(t(lang, 'toasts.allQuestsDone'));
    } else if (nextDone) {
      showToast(t(lang, 'toasts.questDone'));
    }
  };

  const handleDeleteQuest = (questId) => {
    setState((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q.id !== questId),
    }));
  };

  const handleAddQuest = ({ icon, label }) => {
    if (usage.customQuests.isReached) {
      showToast(t(lang, 'toasts.questQuotaFull', { planName: plan.name }));
      return;
    }
    setState((prev) => ({
      ...prev,
      quests: [
        ...prev.quests,
        { id: `q${Date.now()}`, label, icon, done: false, custom: true },
      ],
    }));
    showToast(t(lang, 'toasts.questAdded'));
  };

  const handleChangeWater = (delta) => {
    if (delta < 0 && state.waterCups <= 0) return;
    const nextCups = Math.max(0, Math.min(12, state.waterCups + delta));
    setState((prev) => ({ ...prev, waterCups: nextCups }));
    if (delta > 0) {
      if (nextCups === 8) {
        triggerPetalConfetti();
        showToast(t(lang, 'toasts.hydrationGoal'));
      } else {
        showToast(t(lang, 'toasts.hydrationCup', { cups: nextCups }));
      }
    }
  };

  const handleToggleEcoHabit = (habitId) => {
    const target = state.ecoHabits.find((e) => e.id === habitId);
    if (!target) return;
    const nextDone = !target.done;
    setState((prev) => ({
      ...prev,
      ecoHabits: prev.ecoHabits.map((e) =>
        e.id === habitId ? { ...e, done: nextDone } : e
      ),
    }));
    if (nextDone) {
      showToast(t(lang, 'toasts.ecoSaved', { co2: target.co2 }));
    }
  };

  // --- Curriculum & Behavioral Intelligence Handlers ---
  const handleCompleteModule = (moduleId) => {
    const already = (state.completedModules || []).includes(moduleId);
    if (already) return;
    setState((prev) => ({
      ...prev,
      completedModules: [...(prev.completedModules || []), moduleId],
    }));
    triggerPetalConfetti();
    showToast(t(lang, 'toasts.moduleCompleted'));
  };

  const handleAddModuleActionAsQuest = ({ icon, label }) => {
    const duplicate = state.quests.some(
      (q) => q.label.toLowerCase() === label.toLowerCase()
    );
    if (duplicate) {
      showToast(t(lang, 'toasts.moduleActionDuplicate'));
      return;
    }
    if (usage.customQuests.isReached) {
      showToast(t(lang, 'toasts.questQuotaFull', { planName: plan.name }));
      return;
    }
    setState((prev) => ({
      ...prev,
      quests: [
        ...prev.quests,
        { id: `q${Date.now()}`, label, icon, done: false, custom: true },
      ],
    }));
    showToast(t(lang, 'toasts.moduleActionAdded'));
  };

  // --- Profile Handlers ---
  const handleSaveProfile = ({ name, focus }) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, name, focus },
    }));
    showToast(t(lang, 'toasts.profileSaved'));
  };

  const handleRevisitOnboarding = () => {
    closeModal();
    setState((prev) => ({ ...prev, onboardingStep: 1, screen: 'onboarding' }));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  const handleResetApp = () => {
    clearState();
    const fresh = createDefaultState();
    fresh.language = lang;
    setState(fresh);
    closeModal();
    showToast(t(lang, 'toasts.appReset'));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  // --- Specialist Chat Helpers ---
  const openLiveChat = (therapist) => {
    setState((prev) => {
      if (prev.sessionMessages[therapist.id]) return prev;
      return {
        ...prev,
        sessionMessages: {
          ...prev.sessionMessages,
          [therapist.id]: [
            { sender: 'them', isGreeting: true, text: therapist.greeting },
          ],
        },
      };
    });
    setActiveModal({ type: 'chat', therapistId: therapist.id });
  };

  const handleAppendChatMessage = (therapistId, msg) => {
    setState((prev) => {
      const existing = prev.sessionMessages[therapistId] || [];
      const prevUsage = prev.subscription?.usage || {};
      const nextChatCount =
        msg.sender === 'me'
          ? (prevUsage.chatMessagesThisWeek || 0) + 1
          : prevUsage.chatMessagesThisWeek || 0;
      return {
        ...prev,
        sessionMessages: {
          ...prev.sessionMessages,
          [therapistId]: [...existing, msg],
        },
        subscription: {
          ...prev.subscription,
          usage: {
            ...prevUsage,
            chatMessagesThisWeek: nextChatCount,
          },
        },
      };
    });
  };

  // --- Specialists Handlers ---
  const handleToggleFavorite = (therapistId) => {
    const isFav = state.favoriteTherapists.includes(therapistId);
    setState((prev) => ({
      ...prev,
      favoriteTherapists: isFav
        ? prev.favoriteTherapists.filter((id) => id !== therapistId)
        : [...prev.favoriteTherapists, therapistId],
    }));
    showToast(isFav ? t(lang, 'toasts.favRemoved') : t(lang, 'toasts.favAdded'));
  };

  const handleBookTherapist = (therapistId) => {
    closeModal();
    setState((prev) => ({
      ...prev,
      booking: { ...prev.booking, therapistId },
      screen: 'booking',
    }));
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  };

  // --- Booking Handlers ---
  const handleUpdateBookingDraft = (patch) => {
    setState((prev) => ({
      ...prev,
      booking: { ...prev.booking, ...patch },
    }));
  };

  const handleConfirmBooking = () => {
    if (usage.sessions.isReached) {
      showToast(t(lang, 'toasts.bookingQuotaFull', { planName: plan.name }));
      return;
    }

    const therapists = getTherapists(lang);
    const dates = buildNext7Days(lang);
    const item =
      therapists.find((x) => x.id === state.booking.therapistId) || therapists[0];
    const d = dates[state.booking.dateIdx] || dates[0];

    const duplicate = state.bookings.some(
      (b) =>
        b.therapistId === item.id &&
        b.dateIdx === state.booking.dateIdx &&
        b.time === state.booking.time
    );
    if (duplicate) {
      showToast(t(lang, 'toasts.bookingDuplicate'));
      return;
    }

    const newBooking = {
      id: `b${Date.now()}`,
      therapistId: item.id,
      therapistName: item.name,
      dateIdx: state.booking.dateIdx,
      dateLabel: d.full,
      time: state.booking.time,
      format: state.booking.format,
      note: (state.booking.note || '').trim(),
    };

    setState((prev) => ({
      ...prev,
      bookings: [newBooking, ...prev.bookings],
      booking: { ...prev.booking, note: '' },
    }));
    triggerPetalConfetti();
    setActiveModal({ type: 'ticketConfirmed', booking: newBooking });
  };

  const handleCancelBooking = (bookingId) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== bookingId),
    }));
    showToast(t(lang, 'toasts.bookingCancelled'));
  };

  // --- SOS, Parent Monitoring & Subscription Handlers ---
  const handleTriggerSos = ({ reasonId, reasonLabel, severity, note, shareLocation }) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hh}.${mm} WIB`;
    const todayPrefix = getTodayPrefix(lang);
    const permissions = state.parentMonitoring?.permissions || {};
    const primary = state.sos?.contacts?.[0];
    const secondary = state.sos?.contacts?.[1];

    const notifiedTargets = [];
    if (permissions.autoNotifyParentOnSos !== false && primary) {
      notifiedTargets.push(
        `${primary.name} (${getGuardianRelationLabel(primary.relation, lang)})`
      );
    }
    if (plan.limits.multiGuardianAlert && secondary) {
      notifiedTargets.push(
        `${secondary.name} (${getGuardianRelationLabel(secondary.relation, lang)})`
      );
    }
    if (plan.limits.therapistSosEscalation && permissions.escalateSosToTherapist) {
      notifiedTargets.push(
        lang === 'en'
          ? 'Rania Pratiwi, M.Psi., Psikolog (On-call)'
          : lang === 'ko'
            ? 'Rania Pratiwi, M.Psi., Psikolog (대기 상담사)'
            : 'Rania Pratiwi, M.Psi., Psikolog (On-call)'
      );
    }
    if (notifiedTargets.length === 0) {
      notifiedTargets.push(
        lang === 'en'
          ? 'Saved to Safety Log'
          : lang === 'ko'
            ? '안전 로그에 기록됨'
            : 'Tercatat di Log Keamanan'
      );
    }

    const newEvent = {
      id: `sos-${Date.now()}`,
      dayKey: 'Hari ini',
      timestamp: `${todayPrefix} · ${timeStr}`,
      reasonId,
      reasonLabel,
      severity,
      moodAtTime: state.selectedMood,
      note,
      notifiedTargets,
      locationShared: shareLocation,
      planId: plan.id,
      planAtTime: plan.name,
      status: 'active',
      resolvedAt: null,
    };

    setState((prev) => ({
      ...prev,
      sos: {
        ...prev.sos,
        shareSafeLocation: shareLocation,
        events: [newEvent, ...(prev.sos?.events || [])],
      },
    }));
    showToast(t(lang, 'toasts.sosSent', { targets: notifiedTargets.join(' & ') }));
  };

  const handleResolveSos = (sosId) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hh}.${mm} WIB`;
    const todayPrefix = getTodayPrefix(lang);
    setState((prev) => ({
      ...prev,
      sos: {
        ...prev.sos,
        events: (prev.sos?.events || []).map((ev) =>
          ev.id === sosId
            ? { ...ev, status: 'resolved', resolvedAt: `${todayPrefix} · ${timeStr}` }
            : ev
        ),
      },
    }));
    triggerPetalConfetti();
    showToast(t(lang, 'toasts.sosResolved'));
  };

  const handleOpenPriorityChat = () => {
    const therapist = getTherapistById('t1', lang);
    setState((prev) => {
      const existing = prev.sessionMessages[therapist.id] || [
        { sender: 'them', isGreeting: true, text: therapist.greeting },
      ];
      const alreadyAdded = existing[existing.length - 1]?.isPrioritySos;
      return {
        ...prev,
        sessionMessages: {
          ...prev.sessionMessages,
          [therapist.id]: alreadyAdded
            ? existing
            : [
                ...existing,
                {
                  sender: 'them',
                  isPrioritySos: true,
                  text:
                    lang === 'en'
                      ? 'I received your SOS signal right away. Take a slow breath—you are safe here. What just happened? 🌸'
                      : lang === 'ko'
                        ? '방금 SOS 신호를 바로 확인했어요. 천천히 숨을 쉬어보세요—이곳은 안전해요. 방금 어떤 일이 있었나요? 🌸'
                        : 'Saya langsung menerima sinyal SOS kamu. Tarik napas pelan ya—kamu aman di sini. Apa yang baru saja terjadi? 🌸',
                },
              ],
        },
      };
    });
    setActiveModal({ type: 'chat', therapistId: therapist.id });
  };

  const handleUpdateGuardian = (index, updatedContact) => {
    setState((prev) => {
      const nextContacts = [...(prev.sos?.contacts || [])];
      nextContacts[index] = { ...nextContacts[index], ...updatedContact };
      return {
        ...prev,
        sos: {
          ...prev.sos,
          contacts: nextContacts,
        },
      };
    });
    showToast(t(lang, 'toasts.guardianSaved'));
  };

  const handleTogglePermission = (key, value) => {
    setState((prev) => ({
      ...prev,
      parentMonitoring: {
        ...prev.parentMonitoring,
        permissions: {
          ...prev.parentMonitoring?.permissions,
          [key]: value,
        },
      },
    }));
    showToast(t(lang, 'toasts.permissionUpdated'));
  };

  const handleToggleParentLock = (locked) => {
    setState((prev) => ({
      ...prev,
      parentMonitoring: {
        ...prev.parentMonitoring,
        locked,
      },
    }));
    if (locked) {
      showToast(t(lang, 'toasts.dashboardLocked'));
    }
  };

  const handleSwitchPlan = (planId) => {
    const targetPlan = getPlanById(planId, lang);
    setState((prev) => ({
      ...prev,
      subscription: {
        ...prev.subscription,
        planId: targetPlan.id,
      },
    }));
    triggerPetalConfetti();
    showToast(
      t(lang, 'toasts.planSwitched', {
        planName: targetPlan.name,
        badge: targetPlan.badge,
      })
    );
  };

  const handleToggleBillingCycle = (billingCycle) => {
    setState((prev) => ({
      ...prev,
      subscription: {
        ...prev.subscription,
        billingCycle,
      },
    }));
  };

  const handleSendWeeklyDigest = () => {
    if (usage.reportExports.isReached) {
      showToast(t(lang, 'toasts.reportQuotaFull', { planName: plan.name }));
      return;
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hh}.${mm} WIB`;
    const todayPrefix = getTodayPrefix(lang);
    const primary = state.sos?.contacts?.[0];
    const secondary = state.sos?.contacts?.[1];
    const primaryRel = getGuardianRelationLabel(primary?.relation || 'Ibu', lang);
    const recipient =
      plan.limits.multiGuardianAlert && secondary
        ? `${primary?.name || 'Ibu Sari'} & ${secondary.name}`
        : `${primary?.name || 'Ibu Sari'} (${primaryRel})`;

    const newDigest = {
      id: `rep-${Date.now()}`,
      sentAt: `${todayPrefix} · ${timeStr}`,
      period: t(lang, 'family.weekCurrent'),
      score: report.wellbeingScore,
      recipient,
      planName: plan.name,
    };

    setState((prev) => ({
      ...prev,
      parentMonitoring: {
        ...prev.parentMonitoring,
        sentReports: [newDigest, ...(prev.parentMonitoring?.sentReports || [])],
      },
      subscription: {
        ...prev.subscription,
        usage: {
          ...prev.subscription?.usage,
          reportsExportedThisWeek: (prev.subscription?.usage?.reportsExportedThisWeek || 0) + 1,
        },
      },
    }));
    closeModal();
    triggerPetalConfetti();
    showToast(t(lang, 'toasts.reportSent'));
  };

  const handleSaveEncouragementNote = (text) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hh}.${mm} WIB`;
    const todayPrefix = getTodayPrefix(lang);
    const primary = state.sos?.contacts?.[0];
    const primaryRel = getGuardianRelationLabel(primary?.relation || 'Ibu', lang);
    setState((prev) => ({
      ...prev,
      parentMonitoring: {
        ...prev.parentMonitoring,
        encouragementNote: {
          id: `pn-${Date.now()}`,
          from: `${primary?.name || 'Ibu Sari'} (${primaryRel})`,
          text,
          timestamp: `${todayPrefix} · ${timeStr}`,
          likedByChild: false,
        },
      },
    }));
    showToast(t(lang, 'toasts.encourageSent'));
  };

  const handleLikeParentNote = () => {
    const nextLiked = !encouragementNote?.likedByChild;
    setState((prev) => ({
      ...prev,
      parentMonitoring: {
        ...prev.parentMonitoring,
        encouragementNote: prev.parentMonitoring?.encouragementNote
          ? {
              ...prev.parentMonitoring.encouragementNote,
              likedByChild: nextLiked,
            }
          : null,
      },
    }));
    if (nextLiked) {
      showToast(t(lang, 'toasts.heartReplySent'));
    }
  };

  // --- Journal Handlers ---
  const handleAddJournalEntry = (text) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hh}.${mm} WIB`;
    const justNow = getJustNowPrefix(lang);
    const moods = getMoods(lang);
    const mood = moods.find((x) => x.id === state.journalSticker);

    setState((prev) => {
      const weeklyMoods = prev.weeklyMoods.map((item, idx) =>
        idx === prev.weeklyMoods.length - 1 && mood
          ? { ...item, score: mood.score, mood: mood.id }
          : item
      );
      return {
        ...prev,
        selectedMood: mood ? mood.id : prev.selectedMood,
        weeklyMoods,
        journalEntries: [
          {
            id: `j${Date.now()}`,
            date: `${justNow} · ${timeStr}`,
            mood: prev.journalSticker,
            starred: false,
            text,
          },
          ...prev.journalEntries,
        ],
      };
    });
    showToast(t(lang, 'toasts.journalSaved'));
  };

  const handleToggleJournalStar = (entryId) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.map((entry) =>
        entry.id === entryId ? { ...entry, starred: !entry.starred } : entry
      ),
    }));
  };

  const handleDeleteJournalEntry = (entryId) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((entry) => entry.id !== entryId),
    }));
    showToast(t(lang, 'toasts.journalDeleted'));
  };

  const renderModalContent = () => {
    if (!activeModal) return null;

    switch (activeModal.type) {
      case 'profile':
        return (
          <ProfileModal
            lang={lang}
            onChangeLanguage={handleChangeLanguage}
            user={state.user}
            nightMode={state.nightMode}
            plan={plan}
            onToggleNightMode={toggleNightMode}
            onSaveProfile={handleSaveProfile}
            onOpenFamily={() => openFamilyTab('subscription')}
            onRevisitOnboarding={handleRevisitOnboarding}
            onResetApp={handleResetApp}
            onClose={closeModal}
          />
        );

      case 'addQuest':
        return (
          <AddQuestModal
            lang={lang}
            questQuota={usage.customQuests}
            planName={plan.name}
            onOpenPlans={() => openFamilyTab('subscription')}
            onAddQuest={handleAddQuest}
            onNotify={showToast}
            onClose={closeModal}
          />
        );

      case 'eco':
        return (
          <EcoHabitsModal
            lang={lang}
            ecoHabits={state.ecoHabits}
            onToggleHabit={handleToggleEcoHabit}
            onClose={closeModal}
          />
        );

      case 'breathing':
        return (
          <BreathingModal
            lang={lang}
            onComplete={() => {
              setState((prev) => ({
                ...prev,
                subscription: {
                  ...prev.subscription,
                  usage: {
                    ...prev.subscription?.usage,
                    breathingMinutesThisWeek:
                      (prev.subscription?.usage?.breathingMinutesThisWeek || 0) + 2,
                  },
                },
              }));
              triggerPetalConfetti();
              showToast(t(lang, 'toasts.breathingDone'));
            }}
            onClose={closeModal}
          />
        );

      case 'waitingRoom': {
        const therapist = getTherapistById(activeModal.therapistId, lang);
        return (
          <WaitingRoomModal
            lang={lang}
            therapist={therapist}
            booking={activeModal.booking}
            onEnterChat={() => openLiveChat(therapist)}
            onLeave={() => {
              closeModal();
              showToast(t(lang, 'toasts.waitingLeave'));
            }}
          />
        );
      }

      case 'chat': {
        const therapist = getTherapistById(activeModal.therapistId, lang);
        const msgs = state.sessionMessages[therapist.id] || [
          { sender: 'them', isGreeting: true, text: therapist.greeting },
        ];
        return (
          <LiveChatModal
            lang={lang}
            therapist={therapist}
            messages={msgs}
            userName={state.user.name}
            chatQuota={usage.chatMessages}
            planName={plan.name}
            onOpenPlans={() => openFamilyTab('subscription')}
            onAppendMessage={handleAppendChatMessage}
            onClose={closeModal}
          />
        );
      }

      case 'therapistDetail': {
        const therapist = getTherapistById(activeModal.therapistId, lang);
        return (
          <TherapistDetailModal
            lang={lang}
            therapist={therapist}
            onBook={handleBookTherapist}
            onClose={closeModal}
          />
        );
      }

      case 'ticketConfirmed':
        return (
          <TicketConfirmedModal
            lang={lang}
            booking={activeModal.booking}
            onGoHome={() => {
              closeModal();
              showToast(t(lang, 'toasts.bookingSavedHome'));
              navigate('home');
            }}
          />
        );

      case 'sos':
        return (
          <SosModal
            lang={lang}
            sos={state.sos}
            permissions={state.parentMonitoring?.permissions}
            plan={plan}
            sosQuota={usage.sosAlerts}
            userName={state.user.name}
            onTriggerSos={handleTriggerSos}
            onResolveSos={handleResolveSos}
            onOpenBreathing={() => {
              setSosCountdownActive(false);
              setActiveModal({ type: 'breathing' });
            }}
            onOpenPriorityChat={handleOpenPriorityChat}
            onOpenPlans={() => openFamilyTab('subscription')}
            onNotify={showToast}
            onClose={closeModal}
            onCountdownChange={setSosCountdownActive}
          />
        );

      case 'weeklyReportPreview':
        return (
          <WeeklyReportPreviewModal
            lang={lang}
            state={state}
            report={report}
            plan={plan}
            usage={usage}
            onSendDigest={handleSendWeeklyDigest}
            onNotify={showToast}
            onClose={closeModal}
            onOpenPlans={() => openFamilyTab('subscription')}
          />
        );

      case 'curriculumModule': {
        const modules = getCurriculumModules(lang);
        const mod = modules.find((m) => m.id === activeModal.moduleId) || modules[0];
        return (
          <CurriculumModuleModal
            key={`${mod.id}-${lang}`}
            lang={lang}
            module={mod}
            isCompleted={(state.completedModules || []).includes(mod.id)}
            onCompleteModule={handleCompleteModule}
            onAddDailyAction={handleAddModuleActionAsQuest}
            onClose={closeModal}
          />
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Soft Pastel Backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sakura-200/55 dark:bg-sakura-400/15 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-lavender-200/60 dark:bg-lavender-400/15 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-matcha-200/55 dark:bg-matcha-400/15 blur-3xl" />
      </div>

      {/* Desktop Header Bar */}
      <DesktopHeader
        lang={lang}
        onChangeLanguage={handleChangeLanguage}
        activeScreen={state.screen}
        journalTab={state.journalTab}
        onNavigate={navigate}
        onOpenEducation={openEducationTab}
        nightMode={state.nightMode}
        onToggleNightMode={toggleNightMode}
        onEnterFullscreen={() => setState((prev) => ({ ...prev, fullscreen: true }))}
        hasActiveSos={hasActiveSos}
        onOpenSos={openSosModal}
      />

      {/* Interactive Phone Frame */}
      <main
        id="mainStage"
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 py-5 sm:py-6"
      >
        <div
          id="phoneBezel"
          className="relative w-full max-w-[390px] sm:w-[390px] h-[790px] sm:h-[844px] max-h-[86vh] sm:max-h-[844px] rounded-[50px] bg-gradient-to-b from-[#4E3B52] via-[#3A2B3D] to-[#2C2030] p-[11px] shadow-[0_28px_70px_-14px_rgba(74,53,72,0.34)] dark:shadow-[0_30px_80px_-14px_rgba(0,0,0,0.75)] ring-4 ring-white/60 dark:ring-lavender-400/20 flex flex-col transition-all duration-300"
        >
          {/* Side Hardware Buttons */}
          <div className="hw-btn hidden sm:block absolute -left-[4px] top-28 w-[4px] h-8 bg-[#5F4963] rounded-l-full" />
          <div className="hw-btn hidden sm:block absolute -left-[4px] top-40 w-[4px] h-14 bg-[#5F4963] rounded-l-full" />
          <div className="hw-btn hidden sm:block absolute -left-[4px] top-56 w-[4px] h-14 bg-[#5F4963] rounded-l-full" />
          <div className="hw-btn hidden sm:block absolute -right-[4px] top-44 w-[4px] h-20 bg-[#5F4963] rounded-r-full" />

          {/* App Viewport */}
          <div
            id="phoneScreen"
            className="relative w-full h-full rounded-[40px] bg-oat dark:bg-twilight-bg text-cocoa dark:text-twilight-text overflow-hidden flex flex-col transition-colors duration-300"
          >
            <PetalConfetti petals={petals} />

            <StatusBar
              lang={lang}
              onCycleLanguage={handleCycleLanguage}
              nightMode={state.nightMode}
              onToggleNightMode={toggleNightMode}
              onExitFullscreen={() => setState((prev) => ({ ...prev, fullscreen: false }))}
              showSos={state.screen !== 'onboarding'}
              hasActiveSos={hasActiveSos}
              onOpenSos={openSosModal}
            />

            <div
              ref={viewportRef}
              id="screenViewport"
              className="flex-1 overflow-y-auto phone-scroll relative pb-24"
            >
              {state.screen === 'onboarding' && (
                <OnboardingScreen
                  lang={lang}
                  onChangeLanguage={handleChangeLanguage}
                  step={state.onboardingStep}
                  user={state.user}
                  onNameChange={handleOnboardingNameChange}
                  onSelectVibe={handleOnboardingVibe}
                  onSelectFocus={handleOnboardingFocus}
                  onSelectSessionStyle={handleOnboardingStyle}
                  onPrevStep={handleOnboardingPrev}
                  onNextStep={handleOnboardingNext}
                  onSkip={handleOnboardingSkip}
                />
              )}

              {state.screen === 'home' && (
                <HomeScreen
                  state={state}
                  plan={plan}
                  report={report}
                  usage={usage}
                  activeSos={activeSos}
                  encouragementNote={encouragementNote}
                  onSelectMood={handleSelectMood}
                  onToggleQuest={handleToggleQuest}
                  onDeleteQuest={handleDeleteQuest}
                  onChangeWater={handleChangeWater}
                  onOpenProfile={() => setActiveModal({ type: 'profile' })}
                  onOpenAddQuest={() => setActiveModal({ type: 'addQuest' })}
                  onOpenEcoHabits={() => setActiveModal({ type: 'eco' })}
                  onOpenBreathing={() => setActiveModal({ type: 'breathing' })}
                  onOpenWaitingRoom={(therapist, booking) =>
                    setActiveModal({
                      type: 'waitingRoom',
                      therapistId: therapist.id,
                      booking,
                    })
                  }
                  onOpenLiveChat={openLiveChat}
                  onNavigateBooking={() => navigate('booking')}
                  onOpenEducation={openEducationTab}
                  onOpenSos={openSosModal}
                  onResolveSos={handleResolveSos}
                  onLikeParentNote={handleLikeParentNote}
                  onOpenFamilyTab={openFamilyTab}
                  onNotify={showToast}
                />
              )}

              {state.screen === 'therapists' && (
                <TherapistsScreen
                  lang={lang}
                  search={state.therapistSearch}
                  filter={state.therapistFilter}
                  favorites={state.favoriteTherapists}
                  onSearchChange={(val) =>
                    setState((prev) => ({ ...prev, therapistSearch: val }))
                  }
                  onFilterChange={(val) =>
                    setState((prev) => ({ ...prev, therapistFilter: val }))
                  }
                  onClearFilters={() =>
                    setState((prev) => ({
                      ...prev,
                      therapistSearch: '',
                      therapistFilter: 'Semua',
                    }))
                  }
                  onToggleFavorite={handleToggleFavorite}
                  onOpenDetail={(therapist) =>
                    setActiveModal({ type: 'therapistDetail', therapistId: therapist.id })
                  }
                  onOpenChat={openLiveChat}
                  onBookTherapist={handleBookTherapist}
                />
              )}

              {state.screen === 'booking' && (
                <BookingScreen
                  lang={lang}
                  bookingDraft={state.booking}
                  bookings={state.bookings}
                  plan={plan}
                  sessionsQuota={usage.sessions}
                  onOpenPlans={() => openFamilyTab('subscription')}
                  onUpdateDraft={handleUpdateBookingDraft}
                  onConfirmBooking={handleConfirmBooking}
                  onCancelBooking={handleCancelBooking}
                />
              )}

              {state.screen === 'journal' && (
                <JournalScreen
                  lang={lang}
                  activeTab={state.journalTab || 'journal'}
                  onSelectTab={(tab) =>
                    setState((prev) => ({ ...prev, journalTab: tab }))
                  }
                  weeklyMoods={state.weeklyMoods}
                  selectedChartDayIdx={state.selectedChartDayIdx}
                  journalSticker={state.journalSticker}
                  journalFilter={state.journalFilter}
                  journalEntries={state.journalEntries}
                  completedModules={state.completedModules || []}
                  onSelectChartDay={(idx) =>
                    setState((prev) => ({ ...prev, selectedChartDayIdx: idx }))
                  }
                  onSelectSticker={(moodId) =>
                    setState((prev) => ({ ...prev, journalSticker: moodId }))
                  }
                  onChangeFilter={(filter) =>
                    setState((prev) => ({ ...prev, journalFilter: filter }))
                  }
                  onAddEntry={handleAddJournalEntry}
                  onToggleStar={handleToggleJournalStar}
                  onDeleteEntry={handleDeleteJournalEntry}
                  onOpenModule={(mod) =>
                    setActiveModal({ type: 'curriculumModule', moduleId: mod.id })
                  }
                  onNotify={showToast}
                />
              )}

              {state.screen === 'family' && (
                <FamilyScreen
                  state={state}
                  plan={plan}
                  usage={usage}
                  report={report}
                  onSelectTab={(tab) =>
                    setState((prev) => ({ ...prev, familyTab: tab }))
                  }
                  onOpenSos={openSosModal}
                  onResolveSos={handleResolveSos}
                  onOpenReportPreview={() =>
                    setActiveModal({ type: 'weeklyReportPreview' })
                  }
                  onUpdateGuardian={handleUpdateGuardian}
                  onTogglePermission={handleTogglePermission}
                  onToggleParentLock={handleToggleParentLock}
                  onSwitchPlan={handleSwitchPlan}
                  onToggleBillingCycle={handleToggleBillingCycle}
                  onSaveEncouragementNote={handleSaveEncouragementNote}
                  onOpenEducation={openEducationTab}
                  onNotify={showToast}
                />
              )}
            </div>

            <BottomNav
              lang={lang}
              activeScreen={state.screen}
              onNavigate={navigate}
              hasActiveSos={hasActiveSos}
            />

            <Toast message={toast.message} visible={toast.visible} />

            <ModalSheet
              open={Boolean(activeModal)}
              onClose={closeModal}
              disableDismiss={activeModal?.type === 'sos' && sosCountdownActive}
              labelledBy={
                activeModal?.type === 'sos'
                  ? 'sosModalTitle'
                  : activeModal?.type === 'weeklyReportPreview'
                    ? 'weeklyReportModalTitle'
                    : activeModal?.type === 'curriculumModule'
                      ? 'curriculumModalTitle'
                      : undefined
              }
            >
              {renderModalContent()}
            </ModalSheet>
          </div>
        </div>
      </main>
    </div>
  );
}
