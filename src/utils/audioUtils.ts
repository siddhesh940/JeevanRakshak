// ==========================================
// Audio Utilities - CPR Metronome & Alerts
// ==========================================

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

/**
 * Play a beep sound at the specified frequency and duration.
 * Used for CPR metronome and alert tones.
 */
export function playBeep(
  frequency: number = 800,
  durationMs: number = 100,
  volume: number = 0.5,
): void {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    gainNode.gain.value = volume;

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Audio not supported - fail silently
  }
}

/**
 * Play a CPR metronome beat at 110 BPM (ideal for 100-120 range).
 */
export function playCPRBeat(isAccent: boolean = false): void {
  playBeep(isAccent ? 1000 : 800, isAccent ? 80 : 60, isAccent ? 0.7 : 0.5);
}

/**
 * Play an alert tone for emergencies.
 */
export function playAlertTone(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Two-tone alert
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.frequency.value = i % 2 === 0 ? 880 : 660;
      gain.gain.value = 0.4;

      osc.start(now + i * 0.3);
      osc.stop(now + i * 0.3 + 0.2);
    }
  } catch {
    // Audio not supported
  }
}

/**
 * Resume audio context after user gesture (required by browsers).
 */
export async function resumeAudio(): Promise<void> {
  if (audioContext?.state === "suspended") {
    await audioContext.resume();
  }
}

export function disposeAudio(): void {
  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }
}
