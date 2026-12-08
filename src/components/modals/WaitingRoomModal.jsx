import { useState } from 'react';
import { PROFESSION_META, getBookingDisplay } from '../../data/bloomyData';
import { t } from '../../i18n/translations';
import TherapistAvatar from '../icons/TherapistAvatar';

export default function WaitingRoomModal({
  lang = 'id',
  therapist,
  booking,
  onEnterChat,
  onLeave,
}) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const profMeta = PROFESSION_META[therapist.profession] || PROFESSION_META.Psikolog;
  const bookingDisplay = booking ? getBookingDisplay(booking, lang) : null;

  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200 font-display text-[11px] font-bold mb-3">
        <span className="w-2 h-2 rounded-full bg-matcha-400 animate-pulse" />
        {t(lang, 'waitingRoom.badge')}
      </span>

      <div className="flex justify-center mb-2">
        <TherapistAvatar avatar={therapist.avatar} className="w-20 h-20" />
      </div>
      <span
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-display text-[10px] font-bold mb-1 ${profMeta.badgeClass}`}
      >
        {profMeta.icon} {therapist.professionLabel}
      </span>
      <h3 className="font-display text-lg font-bold text-cocoa dark:text-twilight-text">
        {therapist.name}
      </h3>
      <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted mb-3">
        {bookingDisplay
          ? `${bookingDisplay.dateLabel} · ${bookingDisplay.time} (${bookingDisplay.formatLabel})`
          : therapist.nextAvailable}
      </p>

      <div className="p-3 rounded-2xl bg-butter-100 dark:bg-twilight-soft border border-butter-300/70 dark:border-twilight-border text-[11.5px] font-bold text-cocoa dark:text-butter-200 mb-4">
        {t(lang, 'waitingRoom.tip')}
      </div>

      <div className="grid grid-cols-2 gap-2.5 mb-3">
        <button
          type="button"
          onClick={() => setMicOn((prev) => !prev)}
          className={`squish-btn py-2.5 rounded-2xl border-2 font-display text-xs font-bold transition ${
            micOn
              ? 'bg-matcha-100 dark:bg-matcha-400/20 border-matcha-300 text-cocoa dark:text-matcha-200'
              : 'bg-sakura-100 dark:bg-sakura-400/20 border-sakura-300 text-sakura-500'
          }`}
        >
          {micOn ? t(lang, 'waitingRoom.micOn') : t(lang, 'waitingRoom.micOff')}
        </button>
        <button
          type="button"
          onClick={() => setCamOn((prev) => !prev)}
          className={`squish-btn py-2.5 rounded-2xl border-2 font-display text-xs font-bold transition ${
            camOn
              ? 'bg-matcha-100 dark:bg-matcha-400/20 border-matcha-300 text-cocoa dark:text-matcha-200'
              : 'bg-sakura-100 dark:bg-sakura-400/20 border-sakura-300 text-sakura-500'
          }`}
        >
          {camOn ? t(lang, 'waitingRoom.camOn') : t(lang, 'waitingRoom.camOff')}
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onLeave}
          className="squish-btn px-4 py-3 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-display text-xs font-bold"
        >
          {t(lang, 'waitingRoom.leaveBtn')}
        </button>
        <button
          type="button"
          onClick={onEnterChat}
          className="squish-btn flex-1 py-3 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold"
        >
          {t(lang, 'waitingRoom.enterChatBtn')}
        </button>
      </div>
    </div>
  );
}
