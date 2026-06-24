"use client";

import { useEffect } from "react";
import { warmGermanSpeech } from "@/lib/speech";

export function SpeechWarmup() {
  useEffect(() => {
    warmGermanSpeech();
  }, []);

  return null;
}
