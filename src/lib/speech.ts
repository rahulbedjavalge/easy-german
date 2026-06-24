let cachedGermanVoice: SpeechSynthesisVoice | null = null;
let voicesReady = false;

function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function pickGermanVoice() {
  if (!canSpeak()) return null;

  const voices = window.speechSynthesis.getVoices();
  cachedGermanVoice =
    voices.find((voice) => voice.lang.toLowerCase() === "de-de") ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("de")) ??
    null;
  voicesReady = voices.length > 0;
  return cachedGermanVoice;
}

export function warmGermanSpeech() {
  if (!canSpeak()) return;

  pickGermanVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    pickGermanVoice();
  };

  // Some browsers keep speech paused after tab sleep or rapid cancellation.
  window.speechSynthesis.resume();
}

export function speakGerman(
  text: string,
  options: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  } = {}
) {
  if (!canSpeak()) return false;

  if (!voicesReady || !cachedGermanVoice) {
    pickGermanVoice();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = options.rate ?? 1.08;
  utterance.pitch = 1;
  utterance.voice = cachedGermanVoice;
  utterance.onstart = options.onStart ?? null;
  utterance.onend = options.onEnd ?? null;
  utterance.onerror = options.onEnd ?? null;

  window.speechSynthesis.cancel();
  window.speechSynthesis.resume();
  window.speechSynthesis.speak(utterance);
  return true;
}
