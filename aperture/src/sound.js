// Original glass and felt cues synthesized entirely with Web Audio.
let context,
  bus,
  enabled = false;
function note(frequency, time, level, decay, pan = 0) {
  if (!enabled || !context || document.hidden) return;
  const at = context.currentTime + time;
  const envelope = context.createGain();
  const stereo = context.createStereoPanner();
  stereo.pan.value = pan;
  envelope.connect(stereo).connect(bus);
  envelope.gain.setValueAtTime(0, at);
  envelope.gain.linearRampToValueAtTime(level, at + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.00001, at + decay);
  for (const [ratio, weight] of [
    [1, 1],
    [2.006, 0.19],
    [3.01, 0.048],
  ]) {
    const tone = context.createOscillator(),
      partial = context.createGain();
    partial.gain.value = weight;
    tone.frequency.setValueAtTime(frequency * ratio * 1.006, at);
    tone.frequency.exponentialRampToValueAtTime(frequency * ratio, at + 0.09);
    tone.connect(partial).connect(envelope);
    tone.start(at);
    tone.stop(at + decay + 0.01);
  }
}
function sync() {
  bus.gain.setTargetAtTime(
    enabled && !document.hidden ? 0.67 : 0,
    context.currentTime,
    0.03,
  );
}
export const sound = {
  async switch(on) {
    if (!window.AudioContext) return false;
    if (!context) {
      context = new AudioContext();
      bus = context.createGain();
      bus.gain.value = 0;
      bus.connect(context.destination);
      document.addEventListener("visibilitychange", sync);
    }
    try {
      if (on) await context.resume();
    } catch {
      return false;
    }
    enabled = on;
    sync();
    if (on) {
      note(329.63, 0, 0.14, 0.9, -0.2);
      note(493.88, 0.085, 0.08, 1.1, 0.25);
    }
    return enabled;
  },
  tap() {
    note(659.25, 0, 0.065, 0.19);
    note(246.94, 0.008, 0.07, 0.21);
  },
  move(i) {
    const fundamental = [164.81, 146.83, 196, 130.81, 174.61][i];
    note(fundamental, 0.01, 0.19, 1.86, -0.4);
    note(fundamental * 1.5, 0.18, 0.1, 1.6, 0.26);
    note(fundamental * 2, 0.39, 0.08, 1.4, 0.52);
  },
};
