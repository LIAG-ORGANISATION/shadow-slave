import type { SceneId } from "../content/model";

// Intervals in semitones, wind band in Hz and swell period in seconds.
// Each place resolves to the same tonal centre so tails can overlap.
const scores: Record<SceneId, [number[], number, number]> = {
  ile: [[0, 7, 14, 15, 19, 14, 10, 7], 730, 7.8],
  cite: [[0, 3, 7, 12, 14, 10, 7, 3], 375, 11],
  trone: [[0, 7, 12, 19, 20, 19, 15, 12], 210, 14],
  labyrinthe: [[0, 1, 7, 13, 12, 7, 3, 1], 1130, 4.7],
  fleche: [[0, 6, 7, 15, 18, 15, 7, 6], 510, 9],
};

export function createScore() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0.45;
  master.connect(context.destination);
  const echo = context.createDelay(2);
  echo.delayTime.value = 0.64;
  const feedback = context.createGain();
  feedback.gain.value = 0.29;
  echo.connect(feedback).connect(echo);
  echo.connect(master);
  const wind = context.createBuffer(
    1,
    context.sampleRate * 5,
    context.sampleRate,
  );
  const samples = wind.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  let release: (() => void) | undefined;
  let current: SceneId | undefined;
  function play(id: SceneId) {
    if (current === id) return;
    current = id;
    release?.();
    const [notes, band, period] = scores[id];
    const bus = context.createGain(),
      now = context.currentTime;
    bus.connect(master);
    bus.connect(echo);
    bus.gain.setValueAtTime(0, now).linearRampToValueAtTime(0.62, now + 1.6);
    const noise = context.createBufferSource(),
      filter = context.createBiquadFilter();
    noise.buffer = wind;
    noise.loop = true;
    filter.type = "bandpass";
    filter.frequency.value = band;
    filter.Q.value = 0.85;
    const waves = context.createGain();
    waves.gain.value = 0.27;
    noise.connect(filter).connect(waves).connect(bus);
    const swell = context.createOscillator(),
      depth = context.createGain();
    swell.frequency.value = 1 / period;
    depth.gain.value = 0.18;
    swell.connect(depth).connect(waves.gain);
    noise.start();
    swell.start();
    function note(hz: number, start: number, duration: number, level: number) {
      const voice = context.createOscillator(),
        gain = context.createGain();
      voice.frequency.value = hz;
      gain.gain
        .setValueAtTime(0, start)
        .linearRampToValueAtTime(level, start + 0.44)
        .exponentialRampToValueAtTime(0.0001, start + duration);
      voice.connect(gain).connect(bus);
      voice.start(start);
      voice.stop(start + duration);
    }
    let index = 0,
      next = now;
    function schedule() {
      while (next < context.currentTime + 0.8) {
        const interval = notes[index % notes.length]!;
        const hz = 146.832 * 2 ** (interval / 12);
        if (index % 4 === 0)
          note(index % 8 === 0 ? 73.416 : 110, next, 11, 0.27);
        note(hz, next, 6, 0.17);
        note(hz * 2.002, next + 0.07, 3, 0.038);
        if (id === "trone" || id === "fleche")
          note(hz * 1.5, next + 0.38, 4, 0.065);
        next += period * 0.13 + 1.03;
        index++;
      }
    }
    schedule();
    const timer = window.setInterval(schedule, 400);
    release = () => {
      clearInterval(timer);
      const end = context.currentTime + 1.6;
      bus.gain
        .cancelScheduledValues(context.currentTime)
        .setValueAtTime(bus.gain.value, context.currentTime)
        .linearRampToValueAtTime(0, end);
      noise.stop(end);
      swell.stop(end);
      noise.onended = () => bus.disconnect();
    };
  }
  function visibility() {
    if (document.hidden) void context.suspend();
    else void context.resume();
  }
  document.addEventListener("visibilitychange", visibility);
  visibility();
  return {
    play,
    close() {
      document.removeEventListener("visibilitychange", visibility);
      release?.();
      master.gain.setTargetAtTime(0, context.currentTime, 0.045);
      window.setTimeout(() => void context.close(), 240);
    },
  };
}
