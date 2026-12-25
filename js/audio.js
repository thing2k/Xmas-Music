/**
 * Subtle synthesized Web Audio cues — zero external audio files required.
 */
(function () {
  let ctx = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, { type = 'sine', gain = 0.08, delay = 0, endFreq = null } = {}) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const vol = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    vol.gain.setValueAtTime(0.0001, now);
    vol.gain.linearRampToValueAtTime(gain, now + 0.015);
    vol.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(vol);
    vol.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function play(effect, enabled = true) {
    if (!enabled) return;
    try {
      if (effect === 'exact') {
        // Warm brassy festive chime arpeggio
        playTone(523.25, 0.24, { type: 'triangle', gain: 0.08, delay: 0 });
        playTone(659.25, 0.28, { type: 'triangle', gain: 0.08, delay: 0.08 });
        playTone(783.99, 0.42, { type: 'sine', gain: 0.075, delay: 0.16 });
      } else if (effect === 'close') {
        // Soft two-note bell
        playTone(440, 0.22, { type: 'triangle', gain: 0.06, delay: 0 });
        playTone(554.37, 0.28, { type: 'sine', gain: 0.055, delay: 0.09 });
      } else if (effect === 'miss') {
        // Gentle muffled turntable thud
        playTone(210, 0.18, { type: 'sine', gain: 0.07, endFreq: 130 });
        playTone(170, 0.22, { type: 'triangle', gain: 0.04, delay: 0.07, endFreq: 110 });
      } else if (effect === 'tick') {
        playTone(880, 0.035, { type: 'sine', gain: 0.022 });
      } else if (effect === 'finish') {
        playTone(523.25, 0.2, { type: 'triangle', gain: 0.07, delay: 0 });
        playTone(659.25, 0.2, { type: 'triangle', gain: 0.07, delay: 0.1 });
        playTone(783.99, 0.24, { type: 'triangle', gain: 0.07, delay: 0.2 });
        playTone(1046.5, 0.55, { type: 'sine', gain: 0.08, delay: 0.3 });
      }
    } catch {
      // silent fallback
    }
  }

  window.ChartAudio = { play };
})();
