// ==========================================
// Vibration Utilities - Haptic Feedback
// ==========================================

/**
 * Trigger a short vibration for button taps.
 */
export function vibrateTap(): void {
  if ("vibrate" in navigator) {
    navigator.vibrate(50);
  }
}

/**
 * Trigger a CPR compression vibration pattern.
 */
export function vibrateCPR(): void {
  if ("vibrate" in navigator) {
    navigator.vibrate(100);
  }
}

/**
 * Trigger an SOS vibration pattern (SOS in Morse code).
 */
export function vibrateSOSPattern(): void {
  if ("vibrate" in navigator) {
    // S-O-S in Morse: ... --- ...
    navigator.vibrate([
      100,
      50,
      100,
      50,
      100, // S (...)
      200, // gap
      300,
      50,
      300,
      50,
      300, // O (---)
      200, // gap
      100,
      50,
      100,
      50,
      100, // S (...)
    ]);
  }
}

/**
 * Trigger an alert vibration for critical emergencies.
 */
export function vibrateAlert(): void {
  if ("vibrate" in navigator) {
    navigator.vibrate([200, 100, 200, 100, 200]);
  }
}

/**
 * Cancel any ongoing vibration.
 */
export function cancelVibration(): void {
  if ("vibrate" in navigator) {
    navigator.vibrate(0);
  }
}
