import { useEffect, useRef, useState } from 'react';
import {
  PROFESSION_META,
  generateCompanionReply,
  getQuickChipsForProfession,
} from '../../data/bloomyData';
import { t } from '../../i18n/translations';
import { isImeComposing } from '../../utils/ime';
import TherapistAvatar from '../icons/TherapistAvatar';

function resolveSystemMessageText(msg, therapist, lang) {
  if (msg.isGreeting) return therapist.greeting;
  if (msg.isPrioritySos) {
    if (lang === 'en') {
      return 'I received your SOS signal right away. Take a slow breath—you are safe here. What just happened? 🌸';
    }
    if (lang === 'ko') {
      return '방금 SOS 신호를 바로 확인했어요. 천천히 숨을 쉬어보세요—이곳은 안전해요. 방금 어떤 일이 있었나요? 🌸';
    }
    return 'Saya langsung menerima sinyal SOS kamu. Tarik napas pelan ya—kamu aman di sini. Apa yang baru saja terjadi? 🌸';
  }
  return msg.text;
}

export default function LiveChatModal({
  lang = 'id',
  therapist,
  messages,
  userName,
  chatQuota,
  planName,
  onOpenPlans,
  onAppendMessage,
  onClose,
}) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const replyTimerRef = useRef(null);
  const langRef = useRef(lang);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const profMeta = PROFESSION_META[therapist.profession] || PROFESSION_META.Psikolog;
  const quickChips = getQuickChipsForProfession(therapist.profession, lang);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (text) => {
    if (chatQuota?.isReached) return;
    const clean = text.trim();
    if (!clean) return;
    onAppendMessage(therapist.id, { sender: 'me', text: clean });
    setInputText('');
    setIsTyping(true);

    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }
    replyTimerRef.current = setTimeout(() => {
      onAppendMessage(therapist.id, {
        sender: 'them',
        text: generateCompanionReply(clean, userName, therapist, langRef.current),
      });
      setIsTyping(false);
    }, 650);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  return (
    <div className="flex flex-col h-[430px]">
      <div className="flex items-center justify-between pb-3 border-b border-sakura-200/70 dark:border-twilight-border gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <TherapistAvatar avatar={therapist.avatar} className="w-10 h-10 shrink-0" />
          <div className="min-w-0">
            <div className="font-display text-sm font-bold leading-tight truncate">
              {therapist.name}
            </div>
            <div className="text-[10.5px] font-bold text-matcha-500 dark:text-matcha-300 truncate">
              {t(lang, 'liveChat.onlineStatus', {
                icon: profMeta.icon,
                profession: therapist.professionLabel,
              })}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {chatQuota && (
            <span
              className={`px-2 py-0.5 rounded-full font-display text-[10px] font-bold ${
                chatQuota.isReached
                  ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300'
                  : 'bg-lavender-100 dark:bg-twilight-soft text-lavender-500 dark:text-lavender-200'
              }`}
            >
              {chatQuota.isUnlimited
                ? t(lang, 'liveChat.unlimitedMsg')
                : t(lang, 'liveChat.countMsg', {
                    used: chatQuota.used,
                    limit: chatQuota.limit,
                  })}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs"
          >
            ✕
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto phone-scroll py-3 space-y-2.5">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                m.sender === 'me'
                  ? 'bg-sakura-400 text-white rounded-br-sm'
                  : 'bg-white dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border text-cocoa dark:text-twilight-text rounded-bl-sm'
              }`}
            >
              {resolveSystemMessageText(m, therapist, lang)}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="px-3.5 py-2 rounded-2xl bg-white dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border text-xs font-bold text-cocoaSoft animate-pulse">
              {t(lang, 'liveChat.typing', { name: therapist.name.split(',')[0] })}
            </div>
          </div>
        )}
      </div>

      {chatQuota?.isReached ? (
        <div className="p-3 rounded-2xl bg-butter-100 dark:bg-amber-500/15 border-2 border-butter-300 dark:border-amber-400/40 text-center space-y-2">
          <p className="text-[11px] font-bold text-cocoa dark:text-butter-100">
            {t(lang, 'liveChat.quotaReached', {
              limit: chatQuota.limit,
              planName,
            })}
          </p>
          <button
            type="button"
            onClick={onOpenPlans}
            className="squish-btn w-full py-2 rounded-full bg-sakura-400 text-white font-display text-xs font-bold"
          >
            {t(lang, 'liveChat.upgradeBtn')}
          </button>
        </div>
      ) : (
        <>
          <div className="flex gap-1.5 overflow-x-auto phone-scroll pb-2">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="squish-btn px-2.5 py-1 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10.5px] font-display font-bold whitespace-nowrap"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (isImeComposing(e)) return;
                  sendMessage(inputText);
                }
              }}
              placeholder={t(lang, 'liveChat.placeholder')}
              className="flex-1 px-3.5 py-2.5 rounded-full bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-sakura-400"
            />
            <button
              type="submit"
              className="squish-btn px-4 py-2.5 rounded-full bg-sakura-400 text-white font-display text-xs font-bold"
            >
              {t(lang, 'liveChat.sendBtn')}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
