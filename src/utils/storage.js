import { STORAGE_KEY, createDefaultState, normalizeLang } from '../data/bloomyData';

export function loadState() {
  const defaults = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const parsedUser = parsed.user && typeof parsed.user === 'object' ? parsed.user : null;
    const parsedBooking =
      parsed.booking && typeof parsed.booking === 'object' ? parsed.booking : null;
    const parsedSos = parsed.sos && typeof parsed.sos === 'object' ? parsed.sos : null;
    const parsedPm =
      parsed.parentMonitoring && typeof parsed.parentMonitoring === 'object'
        ? parsed.parentMonitoring
        : null;
    const parsedSub =
      parsed.subscription && typeof parsed.subscription === 'object'
        ? parsed.subscription
        : null;
    const parsedPmPermissions =
      parsedPm?.permissions && typeof parsedPm.permissions === 'object'
        ? parsedPm.permissions
        : null;
    const parsedSubUsage =
      parsedSub?.usage && typeof parsedSub.usage === 'object' ? parsedSub.usage : null;

    const merged = {
      ...defaults,
      ...parsed,
      language: normalizeLang(parsed.language),
      user: {
        ...defaults.user,
        ...parsedUser,
      },
      booking: {
        ...defaults.booking,
        ...parsedBooking,
      },
      completedModules: Array.isArray(parsed.completedModules)
        ? parsed.completedModules
        : defaults.completedModules,
      sos: {
        ...defaults.sos,
        ...parsedSos,
        contacts: Array.isArray(parsedSos?.contacts)
          ? parsedSos.contacts
          : defaults.sos.contacts,
        events: Array.isArray(parsedSos?.events)
          ? parsedSos.events
          : defaults.sos.events,
      },
      parentMonitoring: {
        ...defaults.parentMonitoring,
        ...parsedPm,
        permissions: {
          ...defaults.parentMonitoring.permissions,
          ...parsedPmPermissions,
        },
        encouragementNote:
          parsedPm?.encouragementNote && typeof parsedPm.encouragementNote === 'object'
            ? { ...defaults.parentMonitoring.encouragementNote, ...parsedPm.encouragementNote }
            : defaults.parentMonitoring.encouragementNote,
        sentReports: Array.isArray(parsedPm?.sentReports)
          ? parsedPm.sentReports
          : defaults.parentMonitoring.sentReports,
      },
      subscription: {
        ...defaults.subscription,
        ...parsedSub,
        usage: {
          ...defaults.subscription.usage,
          ...parsedSubUsage,
        },
      },
    };
    if (merged.onboarded && merged.screen === 'onboarding') {
      merged.screen = 'home';
    }
    return merged;
  } catch {
    return defaults;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
