let activeUtterance = null;

export function isSpeechAvailable() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function getGermanVoices() {
  if (!isSpeechAvailable()) {
    return [];
  }

  return window.speechSynthesis
    .getVoices()
    .filter((voice) =>
      String(voice.lang || "")
        .toLowerCase()
        .startsWith("de")
    );
}

export function findGermanVoice() {
  const germanVoices = getGermanVoices();

  if (germanVoices.length === 0) {
    return null;
  }

  const preferredVoice = germanVoices.find((voice) => {
    const name = String(voice.name || "").toLowerCase();

    return (
      name.includes("google deutsch") ||
      name.includes("microsoft katja") ||
      name.includes("microsoft conrad") ||
      name.includes("anna") ||
      name.includes("vicki")
    );
  });

  return preferredVoice || germanVoices[0];
}

export function stopSpeaking() {
  if (!isSpeechAvailable()) {
    return false;
  }

  window.speechSynthesis.cancel();
  activeUtterance = null;

  return true;
}

export function pauseSpeaking() {
  if (
    !isSpeechAvailable() ||
    !window.speechSynthesis.speaking
  ) {
    return false;
  }

  window.speechSynthesis.pause();
  return true;
}

export function resumeSpeaking() {
  if (
    !isSpeechAvailable() ||
    !window.speechSynthesis.paused
  ) {
    return false;
  }

  window.speechSynthesis.resume();
  return true;
}

export function speakGerman(text, options = {}) {
  if (!isSpeechAvailable()) {
    return false;
  }

  const cleanText = String(text || "").trim();

  if (!cleanText) {
    return false;
  }

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  const germanVoice = findGermanVoice();

  if (germanVoice) {
    utterance.voice = germanVoice;
    utterance.lang = germanVoice.lang || "de-DE";
  } else {
    utterance.lang = options.lang || "de-DE";
  }

  utterance.rate = Math.min(
    2,
    Math.max(0.5, Number(options.rate) || 1)
  );

  utterance.pitch = Math.min(
    2,
    Math.max(0, Number(options.pitch) || 1)
  );

  utterance.volume = Math.min(
    1,
    Math.max(
      0,
      options.volume === undefined
        ? 1
        : Number(options.volume)
    )
  );

  utterance.onstart = () => {
    activeUtterance = utterance;

    if (typeof options.onStart === "function") {
      options.onStart();
    }
  };

  utterance.onend = () => {
    activeUtterance = null;

    if (typeof options.onEnd === "function") {
      options.onEnd();
    }
  };

  utterance.onerror = (event) => {
    activeUtterance = null;

    if (
      event.error !== "canceled" &&
      event.error !== "interrupted" &&
      typeof options.onError === "function"
    ) {
      options.onError(event);
    }
  };

  activeUtterance = utterance;
  window.speechSynthesis.speak(utterance);

  return true;
}

export function isSpeaking() {
  return (
    isSpeechAvailable() &&
    window.speechSynthesis.speaking
  );
}

export function isPaused() {
  return (
    isSpeechAvailable() &&
    window.speechSynthesis.paused
  );
}

export function loadGermanVoices(callback) {
  if (!isSpeechAvailable()) {
    if (typeof callback === "function") {
      callback([]);
    }

    return () => {};
  }

  const sendVoices = () => {
    const voices = getGermanVoices();

    if (typeof callback === "function") {
      callback(voices);
    }
  };

  sendVoices();
  window.speechSynthesis.addEventListener(
    "voiceschanged",
    sendVoices
  );

  return () => {
    window.speechSynthesis.removeEventListener(
      "voiceschanged",
      sendVoices
    );
  };
}

export function getActiveUtterance() {
  return activeUtterance;
}