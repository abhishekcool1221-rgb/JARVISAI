/* ============================================================
   JARVIS Personal AI HUD — Standalone Progressive Web App
   Supports English, Hindi (हिन्दी), and Maithili (मैथिली)
   ============================================================ */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    HISTORY: "jarvis_pwa_history_v1",
    SETTINGS: "jarvis_pwa_settings_v1"
  };

  const LANGUAGES = {
    en: {
      code: "en",
      short: "EN",
      native: "English",
      stt: "en-IN",
      ttsPreferred: ["en-GB", "en-IN", "en-US"],
      devanagari: false,
      placeholder: "Speak or type a command...",
      listen: "LISTEN",
      stop: "STOP",
      aiNotice: "AI chat requires Firebase — showing sample responses. Voice, TTS, clock, history & web actions work locally.",
      status: {
        idle: "SYSTEM READY",
        listening: "LISTENING...",
        processing: "ANALYZING...",
        speaking: "TRANSMITTING",
        error: "ALERT"
      },
      quick: [
        "What time is it?",
        "Today's date",
        "Battery status",
        "Open YouTube",
        "Open Maps",
        "Search Mars news"
      ],
      greeting(hour) {
        if (hour < 12) return "Good morning, sir. All local systems are online and standing by.";
        if (hour < 17) return "Good afternoon, sir. Voice core and telemetry are ready.";
        if (hour < 22) return "Good evening, sir. How may I assist you?";
        return "Online at your command, sir. Quiet mode telemetry active.";
      },
      timeReply: (t) => `The current time is ${t}, sir.`,
      dateReply: (d) => `Today is ${d}, sir.`,
      batteryReply: (pct, ch) =>
        ch ? `Power reserves are at ${pct} percent and charging, sir.` : `Power reserves are at ${pct} percent on battery, sir.`,
      batteryUnavailable: "Battery telemetry is restricted by this browser, sir.",
      opening: (name) => `Opening ${name} now, sir.`,
      searching: (q) => `Opening web search for "${q}", sir.`,
      cleared: "Conversation archive cleared, sir.",
      voiceTest: "Jarvis voice calibration complete. Deep acoustic profile is online, sir."
    },
    hi: {
      code: "hi",
      short: "हिन्दी",
      native: "हिन्दी",
      stt: "hi-IN",
      ttsPreferred: ["hi-IN", "en-IN"],
      devanagari: true,
      placeholder: "बोलें या कमांड लिखें...",
      listen: "सुनें",
      stop: "रोकें",
      aiNotice: "AI चैट के लिए Firebase आवश्यक है — अभी नमूना उत्तर दिख रहे हैं। वॉयस, समय, इतिहास और वेब कमांड लोकल चलते हैं।",
      status: {
        idle: "सिस्टम तैयार",
        listening: "सुन रहा हूँ...",
        processing: "विश्लेषण जारी...",
        speaking: "बोल रहा हूँ",
        error: "चेतावनी"
      },
      quick: [
        "समय क्या है?",
        "आज की तारीख",
        "बैटरी कितनी है?",
        "यूट्यूब खोलो",
        "मैप्स खोलो",
        "खोजो आज की खबरें"
      ],
      greeting(hour) {
        if (hour < 12) return "सुप्रभात सर। सभी लोकल सिस्टम ऑनलाइन हैं और आपके आदेश की प्रतीक्षा में हैं।";
        if (hour < 17) return "नमस्कार सर। वॉयस कोर और टेलीमेट्री तैयार हैं।";
        if (hour < 22) return "शुभ संध्या सर। बताइए, मैं आपकी क्या सहायता करूँ?";
        return "सर, मैं आपकी सेवा में सक्रिय हूँ। आदेश दीजिए।";
      },
      timeReply: (t) => `सर, अभी समय ${t} हुआ है।`,
      dateReply: (d) => `सर, आज ${d} है।`,
      batteryReply: (pct, ch) =>
        ch ? `सर, बैटरी ${pct} प्रतिशत है और अभी चार्ज हो रही है।` : `सर, बैटरी ${pct} प्रतिशत शेष है।`,
      batteryUnavailable: "सर, इस ब्राउज़र में बैटरी जानकारी उपलब्ध नहीं है।",
      opening: (name) => `सर, ${name} खोल रहा हूँ।`,
      searching: (q) => `सर, "${q}" के लिए वेब खोज खोल रहा हूँ।`,
      cleared: "सर, बातचीत का इतिहास साफ़ कर दिया गया है।",
      voiceTest: "जार्विस वॉयस कैलिब्रेशन पूरा हुआ। गहरी आवाज़ प्रोफ़ाइल अब सक्रिय है, सर।"
    },
    mai: {
      code: "mai",
      short: "मैथिली",
      native: "मैथिली",
      stt: "hi-IN",
      ttsPreferred: ["mai-IN", "hi-IN", "en-IN"],
      devanagari: true,
      placeholder: "बाजू वा कमांड लिखू...",
      listen: "सुनू",
      stop: "रोकू",
      aiNotice: "AI चैट लेल Firebase आवश्यक अछि — एखन नमूना उत्तर देखल जा रहल अछि। वॉयस, समय, इतिहास आ वेब कमांड लोकल चलैत अछि।",
      status: {
        idle: "सिस्टम तैयार",
        listening: "सुनि रहल छी...",
        processing: "जाँच भऽ रहल...",
        speaking: "बाजि रहल छी",
        error: "चेतावनी"
      },
      quick: [
        "कतेक बजल अछि?",
        "आइ कोन तारीख अछि?",
        "बैटरी कतेक अछि?",
        "यूट्यूब खोलू",
        "मैप्स खोलू",
        "ताकू मिथिला समाचार"
      ],
      greeting(hour) {
        if (hour < 12) return "प्रणाम सर। सभ लोकल सिस्टम ऑनलाइन अछि आ अहाँक आदेशक प्रतीक्षा मे अछि।";
        if (hour < 17) return "नमस्कार सर। वॉयस कोर आ टेलीमेट्री तैयार अछि।";
        if (hour < 22) return "शुभ संध्या सर। कहू, हम अहाँक की सहायता करी?";
        return "सर, हम अहाँक सेवा मे सक्रिय छी। आदेश दियौ।";
      },
      timeReply: (t) => `सर, एखन समय ${t} भेल अछि।`,
      dateReply: (d) => `सर, आइ ${d} अछि।`,
      batteryReply: (pct, ch) =>
        ch ? `सर, बैटरी ${pct} प्रतिशत अछि आ एखन चार्ज भऽ रहल अछि।` : `सर, बैटरी ${pct} प्रतिशत बाँचल अछि।`,
      batteryUnavailable: "सर, ई ब्राउज़र मे बैटरीक जानकारी उपलब्ध नहि अछि।",
      opening: (name) => `सर, ${name} खोलि रहल छी।`,
      searching: (q) => `सर, "${q}" लेल वेब खोज खोलि रहल छी।`,
      cleared: "सर, बातचीतक इतिहास साफ कऽ देल गेल।",
      voiceTest: "जार्विस वॉयस कैलिब्रेशन पूर्ण भेल। गंभीर आवाज़ प्रोफ़ाइल आब सक्रिय अछि, सर।"
    }
  };

  const MALE_HINTS = ["male", "man", "baritone", "daniel", "oliver", "arthur", "rishi", "david", "george", "guy", "madhur", "prabhat"];
  const FEMALE_HINTS = ["female", "woman", "samantha", "karen", "victoria", "zira", "swara", "lekha", "neerja"];

  const state = {
    tab: "core",
    reactor: "idle",
    rms: 0,
    listening: false,
    speaking: false,
    processing: false,
    partial: "",
    latestReply: "",
    latestCategory: "greeting",
    filterLang: "all",
    searchQuery: "",
    battery: { pct: null, charging: false },
    online: navigator.onLine,
    deferredInstallPrompt: null,
    settings: loadSettings(),
    history: loadHistory(),
    voices: []
  };

  let recognition = null;
  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let micAnimId = null;

  // ---------- Persistence ----------
  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || "{}");
      return {
        lang: LANGUAGES[saved.lang] ? saved.lang : "en",
        pitch: typeof saved.pitch === "number" ? saved.pitch : 0.72,
        rate: typeof saved.rate === "number" ? saved.rate : 0.94,
        autoSpeak: saved.autoSpeak !== false,
        voiceName: saved.voiceName || ""
      };
    } catch {
      return { lang: "en", pitch: 0.72, rate: 0.94, autoSpeak: true, voiceName: "" };
    }
  }

  function saveSettings() {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
  }

  function loadHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveHistory() {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history.slice(-250)));
  }

  function addMessage(role, text, category = "device", lang = state.settings.lang) {
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      role,
      text,
      category,
      lang,
      timestamp: Date.now()
    };
    state.history.push(entry);
    saveHistory();
    renderConsole();
    renderHistory();
  }

  // ---------- AI Boundary (Sample Responses — Firebase Not Enabled) ----------
  const AiService = {
    isLive: false,
    async reply(prompt, langCode) {
      await new Promise((r) => setTimeout(r, 520));
      const lower = prompt.toLowerCase();
      if (langCode === "hi") {
        if (/(नमस्ते|हेलो|हाय|जार्विस|कौन हो)/.test(lower)) {
          return "[नमूना AI उत्तर] नमस्कार सर। मैं जार्विस हूँ और लोकल मोड में सक्रिय हूँ। लाइव Gemini उत्तरों के लिए Firebase आवश्यक है, जबकि वॉयस इनपुट, गहरी आवाज़, समय-तारीख और वेब कमांड पूरी तरह चालू हैं।";
        }
        return "[नमूना AI उत्तर] आपका संदेश दर्ज कर लिया गया है, सर। लाइव AI बातचीत के लिए Firebase आवश्यक है। अभी आप \"समय क्या है?\", \"बैटरी कितनी है?\", \"यूट्यूब खोलो\", या \"खोजो [विषय]\" आज़मा सकते हैं।";
      }
      if (langCode === "mai") {
        if (/(नमस्कार|प्रणाम|जार्विस|के छी)/.test(lower)) {
          return "[नमूना AI उत्तर] प्रणाम सर। हम जार्विस छी आ लोकल मोड मे सक्रिय छी। लाइव Gemini उत्तर लेल Firebase आवश्यक अछि, मुदा वॉयस इनपुट, गंभीर आवाज़, समय-तारीख आ वेब कमांड चालू अछि।";
        }
        return "[नमूना AI उत्तर] अहाँक संदेश लिखल गेल अछि, सर। लाइव AI उत्तर लेल Firebase आवश्यक अछि। एखन अहाँ \"कतेक बजल अछि?\", \"बैटरी कतेक अछि?\" वा \"यूट्यूब खोलू\" आज़मा सकैत छी।";
      }
      if (/(hello|hi|hey|jarvis|who are you)/.test(lower)) {
        return "[Sample AI Response] Hello, sir. I am JARVIS running in offline-capable PWA mode. Live Gemini replies require Firebase setup, while voice input, deep male speech output, telemetry, and local commands are active.";
      }
      if (/(joke|funny)/.test(lower)) {
        return "[Sample AI Response] Why do developers love dark mode? Because light attracts bugs, sir.";
      }
      return "[Sample AI Response] Command logged, sir. Open-ended AI answers require Firebase for Gemini connectivity. Right now try \"What time is it?\", \"Battery status\", \"Open YouTube\", or \"Search [topic]\".";
    }
  };

  // ---------- Deep Male Text-to-Speech ----------
  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    const all = window.speechSynthesis.getVoices() || [];
    state.voices = all;
    const select = document.getElementById("voice-select");
    const current = state.settings.voiceName;
    select.innerHTML = `<option value="">Auto Deep Male</option>`;
    all
      .filter((v) => /^(en|hi|mai)/i.test(v.lang))
      .slice(0, 24)
      .forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.name;
        opt.textContent = `${v.name} (${v.lang})`;
        if (v.name === current) opt.selected = true;
        select.appendChild(opt);
      });
    updateActiveVoiceLabel();
  }

  function pickBestVoice(langCode) {
    const langCfg = LANGUAGES[langCode] || LANGUAGES.en;
    if (state.settings.voiceName) {
      const explicit = state.voices.find((v) => v.name === state.settings.voiceName);
      if (explicit) return explicit;
    }
    const candidates = state.voices.filter((v) => {
      const vl = v.lang.toLowerCase();
      if (langCode === "en") return vl.startsWith("en");
      if (langCode === "hi") return vl.startsWith("hi");
      return vl.startsWith("mai") || vl.startsWith("hi");
    });
    if (!candidates.length) return null;
    let best = candidates[0];
    let bestScore = -999;
    for (const v of candidates) {
      let score = 0;
      const vl = v.lang.toLowerCase();
      const vn = v.name.toLowerCase();
      langCfg.ttsPreferred.forEach((pref, idx) => {
        if (vl.startsWith(pref.toLowerCase())) score += 40 - idx * 10;
      });
      if (MALE_HINTS.some((h) => vn.includes(h))) score += 60;
      if (FEMALE_HINTS.some((h) => vn.includes(h))) score -= 40;
      if (v.localService) score += 12;
      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  }

  function updateActiveVoiceLabel() {
    const chosen = pickBestVoice(state.settings.lang);
    document.getElementById("active-voice-label").textContent = chosen
      ? `${chosen.name} (${chosen.lang})`
      : "System Default (Deep Pitch)";
  }

  function speak(text, langCode = state.settings.lang) {
    if (!("speechSynthesis" in window)) return;
    const clean = text.replace(/\[.*?\]/g, "").replace(/[*#`_~]/g, "").trim();
    if (!clean) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    const voice = pickBestVoice(langCode);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = LANGUAGES[langCode]?.stt || "en-IN";
    }
    utter.pitch = state.settings.pitch;
    utter.rate = state.settings.rate;
    utter.onstart = () => {
      state.speaking = true;
      syncReactorState();
    };
    utter.onend = utter.onerror = () => {
      state.speaking = false;
      syncReactorState();
    };
    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.speaking = false;
    syncReactorState();
  }

  // ---------- Speech-to-Text + Live RMS Visualizer ----------
  async function startMicLevelMonitor() {
    try {
      if (!navigator.mediaDevices?.getUserMedia) return;
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      const source = audioCtx.createMediaStreamSource(micStream);
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const pump = () => {
        if (!state.listening || !analyser) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        state.rms = Math.min(1, avg / 95);
        micAnimId = requestAnimationFrame(pump);
      };
      pump();
    } catch {
      // Fallback gentle synthetic pulse while SpeechRecognition runs
      state.rms = 0.35;
    }
  }

  function stopMicLevelMonitor() {
    if (micAnimId) cancelAnimationFrame(micAnimId);
    micAnimId = null;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    analyser = null;
    state.rms = 0;
  }

  function startListening() {
    stopSpeaking();
    clearError();
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showError("Speech recognition is not supported in this browser. Try Chrome on Android or type below.");
      return;
    }
    try {
      if (recognition) recognition.abort();
      recognition = new SpeechRec();
      recognition.lang = LANGUAGES[state.settings.lang].stt;
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        state.listening = true;
        state.partial = "";
        startMicLevelMonitor();
        syncReactorState();
      };

      recognition.onresult = (event) => {
        let interim = "";
        let finalText = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalText += transcript;
          else interim += transcript;
        }
        state.partial = (finalText || interim).trim();
        renderResponsePanel();
        if (finalText.trim()) {
          handleCommand(finalText.trim());
        }
      };

      recognition.onerror = (event) => {
        if (event.error !== "aborted") {
          const msg =
            event.error === "not-allowed"
              ? "Microphone permission denied. Enable mic access in browser settings."
              : event.error === "no-speech"
              ? "No voice detected. Tap Listen and speak clearly."
              : `Voice error: ${event.error}`;
          showError(msg);
        }
      };

      recognition.onend = () => {
        state.listening = false;
        stopMicLevelMonitor();
        syncReactorState();
      };

      recognition.start();
    } catch (err) {
      state.listening = false;
      showError(`Could not start microphone: ${err.message}`);
      syncReactorState();
    }
  }

  function stopListening() {
    if (recognition) {
      try { recognition.stop(); } catch {}
    }
    state.listening = false;
    stopMicLevelMonitor();
    syncReactorState();
  }

  // ---------- Command Parser & Web/Device Actions ----------
  function launchWebAction(actionId) {
    const langCfg = LANGUAGES[state.settings.lang];
    const targets = {
      youtube: ["YouTube", "https://www.youtube.com"],
      maps: ["Maps", "https://maps.google.com"],
      google: ["Google", "https://www.google.com"],
      gmail: ["Mail", "mailto:"],
      phone: ["Phone Dialer", "tel:"],
      sms: ["Messages", "sms:"],
      whatsapp: ["WhatsApp", "https://wa.me/"]
    };
    const item = targets[actionId];
    if (!item) return null;
    window.open(item[1], "_blank", "noopener,noreferrer");
    return langCfg.opening(item[0]);
  }

  async function handleCommand(rawText) {
    const input = rawText.trim();
    if (!input) return;
    const lower = input.toLowerCase();
    const langCode = state.settings.lang;
    const langCfg = LANGUAGES[langCode];

    clearError();
    state.partial = "";
    state.processing = true;
    syncReactorState();
    addMessage("user", input, "device", langCode);

    let reply = null;
    let category = "device";

    // Clear history
    if (/(clear history|delete history|इतिहास साफ़|इतिहास साफ|हिस्ट्री डिलीट)/.test(lower)) {
      state.history = [];
      saveHistory();
      reply = langCfg.cleared;
    }
    // Time
    else if (/(what time|current time|time now|समय क्या|कितने बजे|कतेक बजल|बजल अछि)/.test(lower)) {
      const locale = langCode === "en" ? "en-US" : "hi-IN";
      const t = new Date().toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
      reply = langCfg.timeReply(t);
    }
    // Date
    else if (/(what date|today's date|todays date|आज की तारीख|आइ कोन तारीख|तारीख क्या|तारीख की)/.test(lower)) {
      const locale = langCode === "en" ? "en-US" : "hi-IN";
      const d = new Date().toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      reply = langCfg.dateReply(d);
    }
    // Battery
    else if (/(battery|charge|बैटरी|चार्ज)/.test(lower)) {
      reply = state.battery.pct !== null
        ? langCfg.batteryReply(state.battery.pct, state.battery.charging)
        : langCfg.batteryUnavailable;
    }
    // Web search
    else if (/^(search for |search |google |खोजो |सर्च करो |ताकू )/i.test(input)) {
      const query = input.replace(/^(search for |search |google |खोजो |सर्च करो |ताकू )/i, "").trim();
      if (query) {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
        reply = langCfg.searching(query);
        category = "action";
      }
    }
    // Open web/device apps
    else if (/(youtube|यूट्यूब)/.test(lower)) {
      reply = launchWebAction("youtube"); category = "action";
    } else if (/(maps|map|मैप|मैप्स|नक्शा)/.test(lower)) {
      reply = launchWebAction("maps"); category = "action";
    } else if (/(whatsapp|व्हाट्सएप|वाट्सएप)/.test(lower)) {
      reply = launchWebAction("whatsapp"); category = "action";
    } else if (/(gmail|email|mail|जीमेल|ईमेल|मेल)/.test(lower)) {
      reply = launchWebAction("gmail"); category = "action";
    } else if (/(phone|dialer|call|फ़ोन|फोन|डायलर)/.test(lower)) {
      reply = launchWebAction("phone"); category = "action";
    } else if (/(sms|message|मैसेज|संदेश)/.test(lower)) {
      reply = launchWebAction("sms"); category = "action";
    } else if (/(google|browser|chrome|गूगल|ब्राउज़र|क्रोम)/.test(lower)) {
      reply = launchWebAction("google"); category = "action";
    }

    // Fallback to AiService placeholder boundary
    if (!reply) {
      reply = await AiService.reply(input, langCode);
      category = "sample";
    }

    state.processing = false;
    state.latestReply = reply;
    state.latestCategory = category;
    addMessage("assistant", reply, category, langCode);
    renderResponsePanel();
    syncReactorState();
    if (state.settings.autoSpeak) speak(reply, langCode);
  }

  // ---------- UI Rendering ----------
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function showError(msg) {
    const banner = document.getElementById("error-banner");
    document.getElementById("error-text").textContent = msg;
    banner.classList.remove("hidden");
    state.reactor = "error";
    renderStatusBadge();
  }

  function clearError() {
    document.getElementById("error-banner").classList.add("hidden");
    syncReactorState();
  }

  function syncReactorState() {
    if (state.listening) state.reactor = "listening";
    else if (state.processing) state.reactor = "processing";
    else if (state.speaking) state.reactor = "speaking";
    else state.reactor = "idle";

    document.getElementById("start-listen-btn").disabled = state.listening;
    document.getElementById("stop-listen-btn").disabled = !(state.listening || state.speaking);
    document.getElementById("console-mic-btn").classList.toggle("listening", state.listening);

    const partialEl = document.getElementById("console-partial");
    if (state.listening && state.partial) {
      partialEl.textContent = `“${state.partial}”`;
      partialEl.classList.remove("hidden");
    } else {
      partialEl.classList.add("hidden");
    }
    renderStatusBadge();
  }

  function renderStatusBadge() {
    const cfg = LANGUAGES[state.settings.lang];
    const badge = document.getElementById("status-badge");
    badge.className = `status-badge ${state.reactor}`;
    document.getElementById("status-text").textContent = cfg.status[state.reactor] || cfg.status.idle;
  }

  function renderLanguageUI() {
    const cfg = LANGUAGES[state.settings.lang];
    document.querySelectorAll(".lang-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.settings.lang);
    });
    document.getElementById("core-input").placeholder = cfg.placeholder;
    document.getElementById("console-input").placeholder = cfg.placeholder;
    document.getElementById("start-listen-label").textContent = cfg.listen;
    document.getElementById("stop-listen-label").textContent = cfg.stop;

    ["console-ai-notice", "settings-ai-notice", "core-ai-notice"].forEach((id) => {
      const el = document.getElementById(id);
      el.textContent = cfg.aiNotice;
      el.classList.toggle("devanagari", cfg.devanagari);
    });

    const quickWrap = document.getElementById("quick-chips");
    quickWrap.innerHTML = "";
    cfg.quick.forEach((cmd) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `quick-chip${cfg.devanagari ? " devanagari" : ""}`;
      b.textContent = cmd;
      b.addEventListener("click", () => handleCommand(cmd));
      quickWrap.appendChild(b);
    });

    updateActiveVoiceLabel();
    renderStatusBadge();
    renderResponsePanel();
  }

  function renderResponsePanel() {
    const cfg = LANGUAGES[state.settings.lang];
    const labelEl = document.getElementById("response-label");
    const textEl = document.getElementById("response-text");
    const noticeEl = document.getElementById("core-ai-notice");

    if (state.listening && state.partial) {
      labelEl.textContent = "LIVE VOICE STREAM";
      textEl.textContent = `“${state.partial}”`;
      noticeEl.classList.add("hidden");
    } else {
      labelEl.textContent = "JARVIS RESPONSE";
      textEl.textContent = state.latestReply;
      noticeEl.classList.toggle("hidden", state.latestCategory !== "sample");
    }
    textEl.classList.toggle("devanagari", cfg.devanagari);
  }

  function renderConsole() {
    const cfg = LANGUAGES[state.settings.lang];
    document.getElementById("console-meta").textContent = `${cfg.native} • ${state.history.length} transmissions`;
    const stream = document.getElementById("chat-stream");
    if (!state.history.length) {
      stream.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">◉</div>
          <div class="section-title">CONSOLE STANDING BY</div>
          <p>Ask for time, date, battery, or say “Open YouTube” in English, हिन्दी, or मैथिली.</p>
        </div>`;
      return;
    }
    stream.innerHTML = "";
    state.history.forEach((m) => {
      const row = document.createElement("div");
      row.className = `bubble-row ${m.role}`;
      const isDeva = LANGUAGES[m.lang]?.devanagari;
      const badgeCls = m.category === "sample" ? "sample" : m.category === "action" ? "action" : "";
      const timeStr = new Date(m.timestamp).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      row.innerHTML = `
        <div class="chat-bubble">
          <div class="bubble-head">
            <span class="bubble-role ${badgeCls}">${m.role === "user" ? `YOU • ${LANGUAGES[m.lang]?.short || "EN"}` : m.category === "sample" ? "JARVIS • SAMPLE AI" : m.category === "action" ? "JARVIS • ACTION" : "JARVIS"}</span>
            ${m.role === "assistant" ? `<button class="icon-btn-sm" type="button" aria-label="Speak">🔊</button>` : ""}
          </div>
          <div class="bubble-body${isDeva ? " devanagari" : ""}"></div>
          <span class="bubble-time">${timeStr}</span>
        </div>`;
      row.querySelector(".bubble-body").textContent = m.text;
      const speakBtn = row.querySelector("button");
      if (speakBtn) speakBtn.addEventListener("click", () => speak(m.text, m.lang));
      stream.appendChild(row);
    });
    stream.scrollTop = stream.scrollHeight;
  }

  function renderHistory() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = [...state.history]
      .reverse()
      .filter((m) => {
        const matchLang = state.filterLang === "all" || m.lang === state.filterLang;
        const matchText = !q || m.text.toLowerCase().includes(q);
        return matchLang && matchText;
      });
    document.getElementById("history-meta").textContent = `${filtered.length} saved local records`;
    const list = document.getElementById("history-list");
    if (!filtered.length) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">◷</div>
          <div class="section-title">${q || state.filterLang !== "all" ? "NO MATCHING RECORDS" : "ARCHIVE EMPTY"}</div>
          <p>All spoken and typed commands are stored locally in your browser.</p>
        </div>`;
      return;
    }
    list.innerHTML = "";
    filtered.forEach((m) => {
      const card = document.createElement("div");
      card.className = "hud-panel";
      const d = new Date(m.timestamp).toLocaleString("en-US", { day: "2-digit", month: "short", hour: "numeric", minute: "2-digit" });
      const isDeva = LANGUAGES[m.lang]?.devanagari;
      card.innerHTML = `
        <div class="panel-top">
          <span class="bubble-role">${m.role.toUpperCase()} • ${LANGUAGES[m.lang]?.short || "EN"}</span>
          <span class="bubble-time">${d}</span>
        </div>
        <p class="bubble-body${isDeva ? " devanagari" : ""}" style="margin:6px 0;"></p>
        <div class="history-actions">
          <button class="icon-btn-sm" data-op="speak" type="button" aria-label="Speak">🔊</button>
          <button class="icon-btn-sm" data-op="copy" type="button" aria-label="Copy">⧉</button>
          <button class="icon-btn-sm" data-op="delete" type="button" style="color:#ff5252;" aria-label="Delete">✕</button>
        </div>`;
      card.querySelector(".bubble-body").textContent = m.text;
      card.querySelector('[data-op="speak"]').addEventListener("click", () => speak(m.text, m.lang));
      card.querySelector('[data-op="copy"]').addEventListener("click", () => {
        navigator.clipboard?.writeText(m.text);
        showToast("Copied to clipboard");
      });
      card.querySelector('[data-op="delete"]').addEventListener("click", () => {
        state.history = state.history.filter((x) => x.id !== m.id);
        saveHistory();
        renderHistory();
        renderConsole();
      });
      list.appendChild(card);
    });
  }

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".tab-view").forEach((s) => s.classList.toggle("active", s.id === `tab-${tab}`));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  }

  // ---------- Telemetry (Live Clock + Battery + Network) ----------
  function updateClock() {
    const now = new Date();
    const h24 = now.getHours();
    const h12 = String(h24 % 12 || 12).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    const sec = String(now.getSeconds()).padStart(2, "0");
    document.getElementById("clock-time").textContent = `${h12}:${min}`;
    document.getElementById("clock-sec").textContent = `:${sec}`;
    document.getElementById("clock-ampm").textContent = h24 >= 12 ? "PM" : "AM";
    document.getElementById("clock-date").textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function updateNetworkUI() {
    state.online = navigator.onLine;
    const dot = document.getElementById("network-dot");
    const text = document.getElementById("network-text");
    dot.className = `stat-dot ${state.online ? "cyan" : "amber"}`;
    text.textContent = state.online ? "ONLINE" : "OFFLINE";
    text.style.color = state.online ? "var(--cyan)" : "var(--amber)";
  }

  function initBattery() {
    if (!navigator.getBattery) {
      document.getElementById("battery-text").textContent = "LOCAL";
      return;
    }
    navigator.getBattery().then((b) => {
      const render = () => {
        state.battery = { pct: Math.round(b.level * 100), charging: b.charging };
        document.getElementById("battery-text").textContent = `${state.battery.pct}%${b.charging ? " ⚡" : ""}`;
        document.getElementById("battery-icon").className = `stat-dot ${state.battery.pct > 20 ? "green" : "amber"}`;
      };
      render();
      b.addEventListener("levelchange", render);
      b.addEventListener("chargingchange", render);
    }).catch(() => {});
  }

  // ---------- Arc Reactor Canvas & Spectrum Visualizer ----------
  function startReactorLoop() {
    const rCanvas = document.getElementById("reactor-canvas");
    const rCtx = rCanvas.getContext("2d");
    const sCanvas = document.getElementById("spectrum-canvas");
    const sCtx = sCanvas.getContext("2d");

    let smoothRms = 0;

    function draw(now) {
      const t = now * 0.001;
      const targetRms = state.listening ? state.rms : 0;
      smoothRms += (targetRms - smoothRms) * 0.22;

      const palette =
        state.reactor === "processing"
          ? ["#ffb300", "#00e5ff"]
          : state.reactor === "error"
          ? ["#ff5252", "#ffb300"]
          : state.reactor === "listening"
          ? ["#80f4ff", "#00e5ff"]
          : ["#00e5ff", "#2979ff"];
      const [primary, secondary] = palette;

      const w = rCanvas.width;
      const h = rCanvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = w * 0.48;
      const pulse = Math.sin(t * 2.2) * 0.5 + 0.5;
      const boost = state.listening ? 0.14 + smoothRms * 0.28 : state.speaking ? 0.12 + pulse * 0.16 : pulse * 0.07;

      rCtx.clearRect(0, 0, w, h);

      // Ambient glow
      const glow = rCtx.createRadialGradient(cx, cy, maxR * 0.1, cx, cy, maxR);
      glow.addColorStop(0, primary + "66");
      glow.addColorStop(0.5, secondary + "28");
      glow.addColorStop(1, "transparent");
      rCtx.fillStyle = glow;
      rCtx.beginPath();
      rCtx.arc(cx, cy, maxR, 0, Math.PI * 2);
      rCtx.fill();

      // Outer ticks
      rCtx.save();
      rCtx.translate(cx, cy);
      rCtx.rotate(t * 0.15);
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const major = i % 5 === 0;
        const r1 = maxR * (major ? 0.84 : 0.88);
        const r2 = maxR * 0.92;
        rCtx.strokeStyle = major ? primary : secondary + "70";
        rCtx.lineWidth = major ? 3.5 : 1.8;
        rCtx.beginPath();
        rCtx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        rCtx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        rCtx.stroke();
      }
      rCtx.restore();

      // Counter-rotating segmented energy arcs
      rCtx.save();
      rCtx.translate(cx, cy);
      rCtx.rotate(-t * (state.reactor === "processing" ? 1.4 : 0.55));
      rCtx.strokeStyle = primary;
      rCtx.lineWidth = 6;
      rCtx.lineCap = "round";
      [0, 1.65, 3.15, 4.95].forEach((start, idx) => {
        const span = idx % 2 === 0 ? 1.1 : 0.78;
        rCtx.beginPath();
        rCtx.arc(0, 0, maxR * 0.78, start, start + span);
        rCtx.stroke();
      });
      rCtx.restore();

      // Reactive waveform halo
      if (state.listening || state.speaking) {
        const bars = 48;
        const baseR = maxR * (0.69 + smoothRms * 0.05);
        for (let i = 0; i < bars; i++) {
          const a = (i / bars) * Math.PI * 2;
          const wave = Math.sin(a * 6 + t * 5) * 0.5 + 0.5;
          const len = state.listening ? 8 + smoothRms * 30 * wave : 7 + 22 * wave * (0.5 + pulse * 0.5);
          rCtx.strokeStyle = primary;
          rCtx.lineWidth = 3.5;
          rCtx.beginPath();
          rCtx.moveTo(cx + Math.cos(a) * baseR, cy + Math.sin(a) * baseR);
          rCtx.lineTo(cx + Math.cos(a) * (baseR + len), cy + Math.sin(a) * (baseR + len));
          rCtx.stroke();
        }
      }

      // Stator housing ring
      rCtx.strokeStyle = secondary + "55";
      rCtx.lineWidth = 10;
      rCtx.beginPath();
      rCtx.arc(cx, cy, maxR * 0.62, 0, Math.PI * 2);
      rCtx.stroke();

      rCtx.strokeStyle = primary;
      rCtx.lineWidth = 3;
      rCtx.beginPath();
      rCtx.arc(cx, cy, maxR * 0.62, 0, Math.PI * 2);
      rCtx.stroke();

      // 10 Stark radial coils
      rCtx.save();
      rCtx.translate(cx, cy);
      rCtx.rotate(t * (state.reactor === "processing" ? 0.9 : 0.22));
      for (let i = 0; i < 10; i++) {
        rCtx.save();
        rCtx.rotate((i / 10) * Math.PI * 2);
        const cg = rCtx.createLinearGradient(0, -maxR * 0.59, 0, -maxR * 0.39);
        cg.addColorStop(0, primary);
        cg.addColorStop(1, secondary + "66");
        rCtx.fillStyle = cg;
        rCtx.strokeStyle = "rgba(255,255,255,0.78)";
        rCtx.lineWidth = 2;
        rCtx.beginPath();
        rCtx.moveTo(-16, -maxR * 0.59);
        rCtx.lineTo(16, -maxR * 0.59);
        rCtx.lineTo(8, -maxR * 0.39);
        rCtx.lineTo(-8, -maxR * 0.39);
        rCtx.closePath();
        rCtx.fill();
        rCtx.stroke();
        rCtx.restore();
      }
      rCtx.restore();

      // Inner dark ring
      rCtx.fillStyle = "#061124";
      rCtx.beginPath();
      rCtx.arc(cx, cy, maxR * 0.33, 0, Math.PI * 2);
      rCtx.fill();
      rCtx.strokeStyle = primary;
      rCtx.lineWidth = 5;
      rCtx.stroke();

      // Core plasma
      const coreR = maxR * (0.20 + boost * 0.14);
      const coreGrad = rCtx.createRadialGradient(cx, cy, 4, cx, cy, coreR * 1.4);
      coreGrad.addColorStop(0, "#ffffff");
      coreGrad.addColorStop(0.35, "#80f4ff");
      coreGrad.addColorStop(0.7, primary);
      coreGrad.addColorStop(1, "transparent");
      rCtx.fillStyle = coreGrad;
      rCtx.beginPath();
      rCtx.arc(cx, cy, coreR * 1.4, 0, Math.PI * 2);
      rCtx.fill();

      // Spectrum visualizer
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
      const count = 30;
      const gap = 8;
      const bw = (sCanvas.width - gap * (count - 1)) / count;
      for (let i = 0; i < count; i++) {
        const norm = i / count;
        const env = Math.max(0.18, Math.sin(norm * Math.PI));
        const wave = Math.sin(norm * Math.PI * 4 + t * 5) * 0.5 + 0.5;
        const amp = state.listening
          ? (0.18 + smoothRms * 0.82 * wave) * env
          : state.speaking
          ? (0.22 + 0.72 * wave) * env
          : state.processing
          ? (0.20 + 0.48 * wave) * env
          : 0.12 * env;
        const bh = Math.max(6, sCanvas.height * amp);
        sCtx.fillStyle = state.reactor === "idle" ? "#1a3a5c" : primary;
        sCtx.globalAlpha = 0.45 + amp * 0.55;
        sCtx.fillRect(i * (bw + gap), (sCanvas.height - bh) / 2, bw, bh);
      }
      sCtx.globalAlpha = 1;

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // ---------- Event Wiring ----------
  function initEvents() {
    // Tabs
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Language chips (HUD + Settings)
    document.querySelectorAll(".lang-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.lang = btn.dataset.lang;
        saveSettings();
        stopSpeaking();
        state.latestReply = LANGUAGES[state.settings.lang].greeting(new Date().getHours());
        state.latestCategory = "greeting";
        renderLanguageUI();
      });
    });

    // Reactor & Listen / Stop controls
    document.getElementById("reactor-btn").addEventListener("click", () => {
      if (state.listening) stopListening();
      else if (state.speaking) stopSpeaking();
      else startListening();
    });
    document.getElementById("start-listen-btn").addEventListener("click", startListening);
    document.getElementById("stop-listen-btn").addEventListener("click", () => {
      stopListening();
      stopSpeaking();
    });
    document.getElementById("console-mic-btn").addEventListener("click", () => {
      if (state.listening) stopListening();
      else startListening();
    });
    document.getElementById("replay-btn").addEventListener("click", () => {
      if (state.speaking) stopSpeaking();
      else speak(state.latestReply, state.settings.lang);
    });
    document.getElementById("error-dismiss-btn").addEventListener("click", clearError);

    // Forms
    document.getElementById("core-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("core-input");
      if (inp.value.trim()) {
        handleCommand(inp.value);
        inp.value = "";
      }
    });
    document.getElementById("console-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("console-input");
      if (inp.value.trim()) {
        handleCommand(inp.value);
        inp.value = "";
      }
    });

    // History search & filters
    document.getElementById("history-search").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderHistory();
    });
    document.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterLang = btn.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));
        renderHistory();
      });
    });
    document.getElementById("clear-history-btn").addEventListener("click", () => {
      if (!state.history.length) return;
      if (confirm("Clear all locally saved conversation records?")) {
        state.history = [];
        saveHistory();
        renderHistory();
        renderConsole();
        showToast(LANGUAGES[state.settings.lang].cleared);
      }
    });

    // Settings Modal
    const modal = document.getElementById("settings-modal");
    const openModal = () => modal.classList.remove("hidden");
    const closeModal = () => modal.classList.add("hidden");
    document.getElementById("open-settings-btn").addEventListener("click", openModal);
    document.querySelectorAll(".open-settings-trigger").forEach((b) => b.addEventListener("click", openModal));
    document.getElementById("close-settings-btn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

    const pitchSlider = document.getElementById("pitch-slider");
    const rateSlider = document.getElementById("rate-slider");
    const autoToggle = document.getElementById("autospeak-toggle");
    pitchSlider.value = state.settings.pitch;
    rateSlider.value = state.settings.rate;
    autoToggle.checked = state.settings.autoSpeak;
    document.getElementById("pitch-val").textContent = `${state.settings.pitch.toFixed(2)}x`;
    document.getElementById("rate-val").textContent = `${state.settings.rate.toFixed(2)}x`;

    pitchSlider.addEventListener("input", (e) => {
      state.settings.pitch = parseFloat(e.target.value);
      document.getElementById("pitch-val").textContent = `${state.settings.pitch.toFixed(2)}x`;
      saveSettings();
    });
    rateSlider.addEventListener("input", (e) => {
      state.settings.rate = parseFloat(e.target.value);
      document.getElementById("rate-val").textContent = `${state.settings.rate.toFixed(2)}x`;
      saveSettings();
    });
    autoToggle.addEventListener("change", (e) => {
      state.settings.autoSpeak = e.target.checked;
      saveSettings();
    });
    document.getElementById("voice-select").addEventListener("change", (e) => {
      state.settings.voiceName = e.target.value;
      saveSettings();
      updateActiveVoiceLabel();
    });
    document.getElementById("test-voice-btn").addEventListener("click", () => {
      speak(LANGUAGES[state.settings.lang].voiceTest, state.settings.lang);
    });
    document.querySelectorAll(".quick-tile").forEach((btn) => {
      btn.addEventListener("click", () => {
        const reply = launchWebAction(btn.dataset.action);
        if (reply) {
          closeModal();
          showToast(reply);
          if (state.settings.autoSpeak) speak(reply, state.settings.lang);
        }
      });
    });

    // Network status
    window.addEventListener("online", updateNetworkUI);
    window.addEventListener("offline", updateNetworkUI);

    // PWA Install Prompt
    const installBtn = document.getElementById("install-btn");
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      installBtn.classList.remove("hidden");
    });
    installBtn.addEventListener("click", async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      const { outcome } = await state.deferredInstallPrompt.userChoice;
      if (outcome === "accepted") {
        installBtn.classList.add("hidden");
        showToast("JARVIS installed on your device!");
      }
      state.deferredInstallPrompt = null;
    });
    window.addEventListener("appinstalled", () => {
      installBtn.classList.add("hidden");
      showToast("JARVIS added to your home screen");
    });
  }

  // ---------- Bootstrap ----------
  function boot() {
    // Handle manifest shortcut ?tab=...
    const tabParam = new URLSearchParams(window.location.search).get("tab");
    if (tabParam === "console" || tabParam === "history") switchTab(tabParam);

    state.latestReply = LANGUAGES[state.settings.lang].greeting(new Date().getHours());
    updateClock();
    setInterval(updateClock, 1000);
    updateNetworkUI();
    initBattery();
    initEvents();
    renderLanguageUI();
    renderConsole();
    renderHistory();
    startReactorLoop();

    if ("speechSynthesis" in window) {
      refreshVoices();
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }

    // Register Service Worker for offline PWA support
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("SW registration failed:", err);
      });
    }

    // Fade out animated splash screen smoothly
    setTimeout(() => {
      document.getElementById("splash-screen").classList.add("fade-out");
    }, 950);
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
