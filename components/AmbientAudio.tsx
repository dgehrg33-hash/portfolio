'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useI18n } from './I18nProvider';

/**
 * Pure Web Audio API harmonic ambient sound toggle.
 * Disabled by default; initializes AudioContext strictly after intentional user click.
 */
export default function AmbientAudio() {
  const { t } = useI18n();
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    return () => {
      oscsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore teardown errors
        }
      });
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  const toggleSound = async () => {
    if (typeof window === 'undefined') return;

    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Subtle atmospheric D-minor 9th harmonic pad
      const freqs = [73.42, 110.0, 146.83, 220.0];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        const oscGain = ctx.createGain();
        oscGain.gain.value = 0.16 / freqs.length;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
      oscsRef.current = oscs;
    }

    const ctx = ctxRef.current;
    const gain = masterGainRef.current;
    if (!ctx || !gain) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    if (isPlaying) {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0, now, 0.25);
      setIsPlaying(false);
    } else {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0.18, now, 0.45);
      setIsPlaying(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={isPlaying}
      aria-label={t('nav.soundToggleAria')}
      title={isPlaying ? t('nav.soundOn') : t('nav.soundOff')}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0d0f14] text-[#939bab] transition-colors duration-200 hover:border-[#60a5fa]/50 hover:text-[#e8ecf2]"
    >
      {isPlaying ? <Volume2 className="h-4 w-4 text-[#60a5fa]" /> : <VolumeX className="h-4 w-4" />}
    </button>
  );
}
