import { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/translations';
import { playSoftChime } from '../../utils/audio';
import BloomyMascot from '../icons/BloomyMascot';

const BREATH_MODES = [
  { id: '478', labelKey: 'breathingModal.mode478', totalSeconds: 76 },
  { id: '60s', labelKey: 'breathingModal.mode60s', totalSeconds: 60 },
  { id: 'box', labelKey: 'breathingModal.modeBox', totalSeconds: 64 },
];

function getBreathSteps(mode, lang) {
  if (mode === '478') {
    return [
      { phase: 'inhale', label: t(lang, 'breathingModal.stepInhaleSlow'), dur: 4, freq: 528 },
      { phase: 'hold', label: t(lang, 'breathingModal.stepHoldSoft'), dur: 7, freq: 594 },
      { phase: 'exhale', label: t(lang, 'breathingModal.stepExhaleSlow'), dur: 8, freq: 396 },
    ];
  }
  if (mode === 'box') {
    return [
      { phase: 'inhale', label: t(lang, 'breathingModal.stepInhale'), dur: 4, freq: 528 },
      { phase: 'hold', label: t(lang, 'breathingModal.stepHold'), dur: 4, freq: 594 },
      { phase: 'exhale', label: t(lang, 'breathingModal.stepExhale'), dur: 4, freq: 396 },
      { phase: 'hold', label: t(lang, 'breathingModal.stepPauseShort'), dur: 4, freq: 440 },
    ];
  }
  return [
    { phase: 'inhale', label: t(lang, 'breathingModal.stepInhale'), dur: 4, freq: 528 },
    { phase: 'hold', label: t(lang, 'breathingModal.stepPause6s'), dur: 2, freq: 594 },
    { phase: 'exhale', label: t(lang, 'breathingModal.stepExhaleFree'), dur: 4, freq: 396 },
  ];
}

function getInitialSeconds(mode) {
  return BREATH_MODES.find((m) => m.id === mode)?.totalSeconds ?? 76;
}

export default function BreathingModal({ lang = 'id', onComplete, onClose }) {
  const [mode, setMode] = useState('478');
  const [soundOn, setSoundOn] = useState(true);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('idle');
  const [phaseStatus, setPhaseStatus] = useState('idle');
  const [phaseLabel, setPhaseLabel] = useState(() => t(lang, 'breathingModal.idlePrompt'));
  const [secondsLeft, setSecondsLeft] = useState(76);
  const [phaseLeft, setPhaseLeft] = useState(0);

  const langRef = useRef(lang);
  const soundOnRef = useRef(soundOn);
  const intervalRef = useRef(null);
  const stepIdxRef = useRef(0);
  const elapsedRef = useRef(0);
  const secondsRef = useRef(76);

  useEffect(() => {
    langRef.current = lang;
    if (!running) {
      setPhaseLabel(
        phaseStatus === 'paused'
          ? t(lang, 'breathingModal.pausedPrompt')
          : t(lang, 'breathingModal.idlePrompt')
      );
    } else {
      const steps = getBreathSteps(mode, lang);
      const current = steps[stepIdxRef.current] || steps[0];
      setPhaseLabel(current.label);
    }
  }, [lang, running, phaseStatus, mode]);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  const stopTimer = useCallback((targetMode) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const nextTotal = getInitialSeconds(targetMode);
    stepIdxRef.current = 0;
    elapsedRef.current = 0;
    secondsRef.current = nextTotal;
    setRunning(false);
    setPhase('idle');
    setPhaseStatus('idle');
    setPhaseLabel(t(langRef.current, 'breathingModal.idlePrompt'));
    setSecondsLeft(nextTotal);
    setPhaseLeft(0);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    stopTimer(nextMode);
  };

  const handleToggleStart = () => {
    if (running) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setRunning(false);
      setPhaseStatus('paused');
      setPhaseLabel(t(langRef.current, 'breathingModal.pausedPrompt'));
      return;
    }

    const steps = getBreathSteps(mode, langRef.current);
    stepIdxRef.current = 0;
    elapsedRef.current = 0;
    if (secondsRef.current <= 0) {
      secondsRef.current = getInitialSeconds(mode);
    }

    setRunning(true);
    setPhaseStatus('running');
    setPhase(steps[0].phase);
    setPhaseLabel(steps[0].label);
    setPhaseLeft(steps[0].dur);
    setSecondsLeft(secondsRef.current);
    playSoftChime(steps[0].freq, soundOnRef.current);

    intervalRef.current = setInterval(() => {
      secondsRef.current -= 1;
      elapsedRef.current += 1;

      if (secondsRef.current <= 0) {
        playSoftChime(660, soundOnRef.current);
        stopTimer(mode);
        onComplete();
        return;
      }

      const currentSteps = getBreathSteps(mode, langRef.current);
      if (elapsedRef.current >= currentSteps[stepIdxRef.current].dur) {
        stepIdxRef.current = (stepIdxRef.current + 1) % currentSteps.length;
        elapsedRef.current = 0;
        const nextStep = currentSteps[stepIdxRef.current];
        setPhase(nextStep.phase);
        setPhaseLabel(nextStep.label);
        playSoftChime(nextStep.freq, soundOnRef.current);
      }

      setSecondsLeft(secondsRef.current);
      setPhaseLeft(currentSteps[stepIdxRef.current].dur - elapsedRef.current);
    }, 1000);
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between mb-3">
        <span className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
          {t(lang, 'breathingModal.title')}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSoundOn((prev) => !prev)}
            className="px-2.5 py-1 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10.5px] font-display font-bold"
          >
            {soundOn ? t(lang, 'breathingModal.soundOn') : t(lang, 'breathingModal.soundOff')}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-bold text-xs"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="inline-flex p-1 rounded-full bg-sakura-50 dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border mb-5">
        {BREATH_MODES.map((bm) => (
          <button
            key={bm.id}
            type="button"
            onClick={() => handleModeSwitch(bm.id)}
            className={`px-3 py-1 rounded-full font-display text-xs font-bold transition ${
              mode === bm.id
                ? 'bg-sakura-400 text-white'
                : 'text-cocoaSoft dark:text-twilight-muted'
            }`}
          >
            {t(lang, bm.labelKey)}
          </button>
        ))}
      </div>

      <div className="relative w-36 h-36 mx-auto flex items-center justify-center mb-4">
        <div className="absolute inset-0 rounded-full bg-sakura-100/70 dark:bg-sakura-400/15" />
        <div className={`breath-flower ${phase}`}>
          <BloomyMascot moodId="blooming" className="w-24 h-24" />
        </div>
      </div>

      <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text">
        {phaseLabel}
      </div>
      <div className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted mt-0.5 mb-5">
        {running
          ? t(lang, 'breathingModal.runningTimer', { phaseLeft, secondsLeft })
          : t(lang, 'breathingModal.idleTimer', { secondsLeft })}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => stopTimer(mode)}
          className="squish-btn px-4 py-3 rounded-full bg-lavender-100 dark:bg-twilight-soft border-b-4 border-lavender-200 dark:border-twilight-border font-display text-xs font-bold text-cocoa dark:text-twilight-text"
        >
          {t(lang, 'breathingModal.resetBtn')}
        </button>
        <button
          type="button"
          onClick={handleToggleStart}
          className="squish-btn flex-1 py-3 rounded-full bg-matcha-400 hover:bg-matcha-500 border-b-4 border-matcha-500 text-white font-display text-sm font-bold shadow-sm"
        >
          {running ? t(lang, 'breathingModal.pauseBtn') : t(lang, 'breathingModal.startBtn')}
        </button>
      </div>
    </div>
  );
}
