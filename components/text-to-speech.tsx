"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { matchingVoices, normalizeSpeechRate, normalizeSpeechText, SPEECH_LANGUAGES, type SpeechLanguage } from "@/lib/speech";

export function TextToSpeech() {
  const { t, language: uiLanguage } = useLanguage();
  const [text, setText] = useState("হিমেল ফান ওয়ার্ল্ডে নিজের মজার পোস্টার তৈরি করুন।");
  const [language, setLanguage] = useState<SpeechLanguage>("bn-BD");
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const availableVoices = useMemo(() => matchingVoices(voices, language), [voices, language]);

  useEffect(() => {
    if (typeof window.speechSynthesis === "undefined") return;
    const synthesis = window.speechSynthesis;
    const loadVoices = () => setVoices(synthesis.getVoices());
    loadVoices();
    synthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      synthesis.removeEventListener("voiceschanged", loadVoices);
      const active = utteranceRef.current;
      if (active) {
        active.onend = null;
        active.onerror = null;
        utteranceRef.current = null;
      }
      synthesis.cancel();
    };
  }, []);

  function cancelSpeech() {
    const active = utteranceRef.current;
    if (active) {
      active.onend = null;
      active.onerror = null;
      utteranceRef.current = null;
    }
    if (typeof window.speechSynthesis !== "undefined") window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function changeLanguage(next: SpeechLanguage) {
    cancelSpeech();
    setLanguage(next);
    setVoiceName("");
    setMessage("");
    setError("");
  }

  function stop() {
    cancelSpeech();
    setMessage(t("speechStopped"));
    setError("");
  }

  function speak() {
    let normalizedText: string;
    let normalizedRate: number;
    try {
      normalizedText = normalizeSpeechText(text);
      normalizedRate = normalizeSpeechRate(rate);
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      setMessage("");
      setError(t(code === "invalid_speech_rate" ? "invalidSpeechRate" : "invalidSpeechText"));
      return;
    }
    if (typeof window.speechSynthesis === "undefined" || typeof window.SpeechSynthesisUtterance !== "function") {
      cancelSpeech();
      setMessage("");
      setError(t("speechUnsupported"));
      return;
    }

    cancelSpeech();
    try {
      const utterance = new window.SpeechSynthesisUtterance(normalizedText);
      utterance.lang = language;
      utterance.rate = normalizedRate;
      const voice = availableVoices.find((item) => item.name === voiceName);
      if (voice) utterance.voice = voice;
      utterance.onend = () => {
        if (utteranceRef.current !== utterance) return;
        utteranceRef.current = null;
        setSpeaking(false);
        setMessage(t("speechFinished"));
        setError("");
      };
      utterance.onerror = () => {
        if (utteranceRef.current !== utterance) return;
        utteranceRef.current = null;
        setSpeaking(false);
        setMessage("");
        setError(t("speechFailed"));
      };
      utteranceRef.current = utterance;
      setText(normalizedText);
      setRate(normalizedRate);
      setSpeaking(true);
      setMessage("");
      setError("");
      window.speechSynthesis.speak(utterance);
    } catch {
      utteranceRef.current = null;
      setSpeaking(false);
      setMessage("");
      setError(t("speechFailed"));
    }
  }

  return (
    <main className="simple-page tool-page">
      <section className="tool-card speech-card">
        <div className="tool-icon" aria-hidden="true">🔊</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("textToSpeech")}</h1>
        <p className="tool-description">{t("textToSpeechDescription")}</p>
        <form className="speech-form" onSubmit={(event) => { event.preventDefault(); speak(); }} noValidate>
          <label className="field-label" htmlFor="speech-text">{t("speechText")}
            <textarea id="speech-text" aria-label={t("speechText")} rows={5} maxLength={500} value={text} onChange={(event) => { setText(event.target.value); setMessage(""); setError(""); }} required />
          </label>
          <label className="field-label" htmlFor="speech-language">{t("speechLanguage")}
            <select id="speech-language" aria-label={t("speechLanguage")} value={language} onChange={(event) => changeLanguage(event.target.value as SpeechLanguage)}>
              {SPEECH_LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.name[uiLanguage]}</option>)}
            </select>
          </label>
          <label className="field-label" htmlFor="speech-voice">{t("speechVoice")}
            <select id="speech-voice" aria-label={t("speechVoice")} value={voiceName} onChange={(event) => setVoiceName(event.target.value)} disabled={!availableVoices.length}>
              <option value="">{t("speechDefaultVoice")}</option>
              {availableVoices.map((voice) => <option key={`${voice.name}-${voice.lang}`} value={voice.name}>{voice.name} ({voice.lang})</option>)}
            </select>
          </label>
          <label className="field-label" htmlFor="speech-rate">{t("speechRate")}
            <span className="speech-rate-row">
              <input id="speech-rate" aria-label={t("speechRate")} type="range" min={0.5} max={2} step={0.1} value={rate} onChange={(event) => setRate(Number(event.target.value))} />
              <output htmlFor="speech-rate">{rate.toFixed(1)}×</output>
            </span>
          </label>
          <div className="speech-actions">
            <button className="button" type="submit" disabled={speaking}>{t("speechSpeak")}</button>
            <button className="button button-secondary" type="button" disabled={!speaking} onClick={stop}>{t("speechStop")}</button>
          </div>
        </form>
        {message && <p className="content-status" role="status">{message}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="tool-note">{t("speechLocalNote")}</p>
      </section>
    </main>
  );
}
