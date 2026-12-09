/** Petits sons (Web Audio) et lecture à voix haute (synthèse vocale française). */

let ctx: AudioContext | null = null;

export function tone(f: number, d = 0.12, type: OscillatorType = 'sine', v = 0.15): void {
  try {
    ctx = ctx || new (window.AudioContext || (window as any).webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(v, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + d);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + d);
  } catch { /* son indisponible : on continue sans */ }
}

export const chime = () => [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, 0.18), i * 90));
export const fanfare = () =>
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.22, 'triangle', 0.18), i * 130));

export const voice = { on: true, last: '' };

export function say(text: string, force = false): void {
  voice.last = text;
  if ((!voice.on && !force) || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR';
    u.rate = 0.95;
    const v = speechSynthesis.getVoices().find((x) => x.lang?.startsWith('fr'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch { /* voix indisponible */ }
}

export function hush(): void {
  try { speechSynthesis.cancel(); } catch { /* rien */ }
}
