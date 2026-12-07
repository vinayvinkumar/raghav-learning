(() => {
  const words = window.dictationLesson.words.map(item => ({ ...item, id: item.word.toLowerCase() }));
  const STORAGE_KEY = "raghav-learning-dictation-20261211-v1";
  const root = document.querySelector("#dictationStage");
  const progressLabel = document.querySelector("#progressLabel");
  const validIds = new Set(words.map(item => item.id));

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return Object.fromEntries(Object.entries(saved).filter(([id, status]) =>
        validIds.has(id) && ["correct", "retry"].includes(status)));
    } catch { return {}; }
  }

  const state = { mode: "learn", group: "1", index: 0, progress: loadProgress(), session: null, storageFailed: false };
  function selectedWords() {
    if (state.group === "retry") return words.filter(item => state.progress[item.id] === "retry");
    if (state.group === "all") return words;
    const start = (Number(state.group) - 1) * 10;
    return words.slice(start, start + 10);
  }
  function shuffled(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function startRound(items = selectedWords()) {
    state.session = { words: shuffled(items), index: 0, revealed: false, outcome: null, attempt: null, results: [] };
  }
  function normalise(value) { return value.trim().toLowerCase(); }
  function checkSpelling(value, item) { return normalise(value) === item.word.toLowerCase(); }

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function button(text, action, kind = "secondary") {
    const element = node("button", `dictation-button dictation-button-${kind}`, text);
    element.type = "button";
    element.addEventListener("click", action);
    return element;
  }
  function cancelSpeech() { window.speechSynthesis?.cancel(); }
  function speechFallback(message) {
    const status = root.querySelector(".dictation-speech-status");
    if (status) status.textContent = `${message} ${root.querySelector(".dictation-parent-cue") ? "Open the parent cue and read the word aloud." : "Ask a parent to read the visible word aloud."}`;
  }
  function speak(text, rate = 0.7) {
    if (!("speechSynthesis" in window)) {
      speechFallback("Audio is unavailable here.");
      return;
    }
    cancelSpeech();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(item => /^en-IN$/i.test(item.lang)) || voices.find(item => /^en-GB$/i.test(item.lang)) || voices.find(item => /^en/i.test(item.lang));
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || "en-GB";
    utterance.rate = rate;
    utterance.onerror = event => {
      if (["canceled", "interrupted"].includes(event.error)) return;
      speechFallback("Audio could not play.");
    };
    window.speechSynthesis.speak(utterance);
  }
  function parentCue(item) {
    const details = node("details", "dictation-parent-cue");
    details.append(node("summary", "", "Parent cue · open away from the learner"), node("p", "", `Say: ${item.word}. ${item.sentence}`));
    return details;
  }
  function audioStatus(card) {
    const status = node("p", "dictation-speech-status");
    status.setAttribute("role", "status");
    card.append(status);
  }
  function updateProgress() {
    const correct = words.filter(item => state.progress[item.id] === "correct").length;
    const retry = words.filter(item => state.progress[item.id] === "retry").length;
    document.querySelector("#dictationProgress").textContent = `${correct} / 30 spelled correctly · ${retry} to practise again`;
    document.querySelector("#dictationProgressFill").style.width = `${correct / 30 * 100}%`;
    if (!document.querySelector("#panelDictation").hidden) progressLabel.textContent = `${correct} / 30 dictation words`;
  }
  function record(outcome) {
    const session = state.session;
    if (session.outcome || !session.revealed) return;
    const item = session.words[session.index];
    session.outcome = outcome;
    session.results.push({ id: item.id, outcome });
    state.progress[item.id] = outcome;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress)); }
    catch { state.storageFailed = true; }
    render();
  }
  function wordCard(item) {
    const card = node("div", "dictation-answer");
    card.append(node("div", "dictation-big-word", item.word), node("p", "dictation-letters", [...item.word.toLowerCase()].join(" · ")), node("p", "dictation-example", item.sentence), node("p", "dictation-tip", item.tip));
    return card;
  }
  function renderLearn() {
    const items = selectedWords();
    if (!items.length) return renderEmpty();
    state.index %= items.length;
    const item = items[state.index];
    const card = node("section", "dictation-card");
    card.append(node("p", "dictation-kicker", `Learn · ${state.index + 1} of ${items.length} · Sheet word ${item.number}`), wordCard(item));
    const actions = node("div", "dictation-actions");
    actions.append(button("🔊 Hear the word", () => speak(item.word), "primary"), button("Hear the letters", () => speak([...item.word.toLowerCase()].join(", "), 0.55)), button("Hear the sentence", () => speak(item.sentence)));
    card.append(actions);
    audioStatus(card);
    const navigation = node("div", "dictation-navigation");
    navigation.append(button("← Previous", () => { cancelSpeech(); state.index = (state.index - 1 + items.length) % items.length; render(); }), button("Cover & write this word", () => { cancelSpeech(); state.mode = "dictate"; startRound([item]); render(); }, "primary"), button("Next →", () => { cancelSpeech(); state.index = (state.index + 1) % items.length; render(); }));
    card.append(navigation, node("p", "dictation-help", "Look at the word, say it, then cover it and write it from memory. Check every letter together."));
    root.append(card);
  }
  function renderEmpty() {
    const card = node("section", "dictation-card");
    card.append(node("h3", "", "No words to retry yet"), node("p", "dictation-help", "Do a dictation round and mark any tricky words “Practise again”. They will appear here."), button("Practise all 30", () => { state.group = "all"; state.mode = "dictate"; startRound(); render(); }, "primary"));
    root.append(card);
  }
  function renderSummary() {
    const session = state.session;
    const missed = session.words.filter(item => session.results.some(result => result.id === item.id && result.outcome === "retry"));
    const correct = session.results.length - missed.length;
    const card = node("section", "dictation-card dictation-summary");
    card.append(node("p", "dictation-kicker", "Round complete"), node("h3", "", `${correct} of ${session.words.length} spelled correctly`), node("p", "dictation-help", missed.length ? "Read the tricky words together, then try them once more." : "Lovely practice! Take a little break, then try another set."));
    if (missed.length) {
      card.append(node("p", "dictation-missed", missed.map(item => item.word).join(" · ")), button(`Retry these ${missed.length} words`, () => { startRound(missed); render(); }, "primary"));
    }
    card.append(button("Start a new round", () => { startRound(); render(); }), button("Back to word cards", () => { state.mode = "learn"; state.index = 0; render(); }));
    root.append(card);
  }
  function renderDictation() {
    if (!state.session) startRound();
    const session = state.session;
    if (!session.words.length) return renderEmpty();
    if (session.index >= session.words.length) return renderSummary();
    const item = session.words[session.index];
    const card = node("section", "dictation-card");
    card.append(node("p", "dictation-kicker", `Dictation · Word ${session.index + 1} of ${session.words.length}`), node("h3", "dictation-prompt", session.revealed ? "Check every letter" : "Listen. Say it. Write it."));
    const actions = node("div", "dictation-actions");
    actions.append(button("🔊 Hear the word", () => speak(item.word), "primary"));
    card.append(actions);
    audioStatus(card);
    if (!session.revealed) {
      card.append(node("div", "dictation-covered", "?"), node("p", "dictation-help", "Write the word on paper. Reveal the answer when you are ready to check."), button("Show answer", () => { cancelSpeech(); session.revealed = true; render(); }));
      const typing = node("details", "dictation-typing");
      typing.append(node("summary", "", "Or type the spelling"));
      const form = node("form", "dictation-type-form");
      const label = node("label", "", "Your spelling");
      label.htmlFor = "dictationSpelling";
      const input = node("input", "dictation-input");
      input.id = "dictationSpelling";
      input.type = "text";
      input.autocomplete = "off";
      input.autocapitalize = "none";
      input.spellcheck = false;
      input.setAttribute("autocorrect", "off");
      input.required = true;
      const feedback = node("p", "dictation-help");
      feedback.setAttribute("role", "status");
      const submit = node("button", "dictation-button dictation-button-primary", "Check spelling");
      submit.type = "submit";
      form.append(label, input, submit, feedback);
      form.addEventListener("submit", event => {
        event.preventDefault();
        if (!normalise(input.value)) { feedback.textContent = "Type a word first."; input.focus(); return; }
        cancelSpeech();
        session.attempt = input.value.trim();
        session.revealed = true;
        record(checkSpelling(input.value, item) ? "correct" : "retry");
      });
      typing.append(form, node("p", "dictation-help", "Spelling checks accept capitals or small letters. Use the sheet’s spelling, including colour."));
      card.append(typing, parentCue(item));
    } else {
      card.append(wordCard(item));
      if (session.attempt !== null) card.append(node("p", "dictation-help", `You wrote: ${session.attempt}`));
      if (!session.outcome) {
        const marking = node("div", "dictation-actions");
        marking.append(button("Spelled correctly ✓", () => record("correct"), "primary"), button("Practise again", () => record("retry")));
        card.append(node("p", "dictation-help", "Parent: compare the written word, then choose a result."), marking);
      } else {
        const feedback = node("p", "dictation-feedback", session.outcome === "correct" ? "You spelled it correctly!" : "Let’s practise this word again.");
        feedback.setAttribute("role", "status");
        card.append(feedback, button(session.index + 1 === session.words.length ? "See my results →" : "Next word →", () => { cancelSpeech(); session.index += 1; session.revealed = false; session.outcome = null; session.attempt = null; render(); }, "primary"));
      }
    }
    root.append(card);
  }
  function renderList() {
    const card = node("section", "dictation-card");
    card.append(node("h3", "", "Basic Reading Words"), node("p", "dictation-help", "All 30 words, in the same order as the school sheet. Select a word to teach it."));
    const list = node("ol", "dictation-word-list");
    words.forEach((item, index) => {
      const entry = node("li", "");
      const select = button(item.word, () => { cancelSpeech(); state.group = String(Math.floor(index / 10) + 1); state.index = index % 10; state.mode = "learn"; render(); });
      const status = state.progress[item.id];
      if (status) select.append(node("small", "", status === "correct" ? "✓ Spelled correctly" : "Practise again"));
      entry.append(select);
      list.append(entry);
    });
    card.append(list);
    root.append(card);
  }
  function render() {
    const restoreFocus = document.activeElement && root.contains(document.activeElement);
    document.querySelectorAll("[data-dictation-mode]").forEach(element => {
      const active = element.dataset.dictationMode === state.mode;
      element.classList.toggle("is-active", active);
      element.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("#dictationSets").hidden = state.mode === "list";
    document.querySelectorAll("[data-dictation-set]").forEach(element => {
      const active = element.dataset.dictationSet === state.group;
      element.classList.toggle("is-active", active);
      element.setAttribute("aria-pressed", String(active));
    });
    root.replaceChildren();
    if (state.mode === "learn") renderLearn();
    else if (state.mode === "dictate") renderDictation();
    else renderList();
    if (state.storageFailed) root.append(node("p", "dictation-help", "Progress is available for this visit. This browser could not save it for next time."));
    updateProgress();
    if (restoreFocus) {
      const target = root.querySelector(".dictation-feedback") || root.querySelector(".dictation-prompt") || root.querySelector(".dictation-big-word") || root.querySelector("h3") || root.querySelector(".dictation-kicker");
      if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
    }
  }
  document.querySelectorAll("[data-dictation-mode]").forEach(element => element.addEventListener("click", () => {
    cancelSpeech();
    const mode = element.dataset.dictationMode;
    if (mode === "dictate" && state.mode !== "dictate") startRound();
    state.mode = mode;
    render();
  }));
  document.querySelectorAll("[data-dictation-set]").forEach(element => element.addEventListener("click", () => {
    cancelSpeech(); state.group = element.dataset.dictationSet; state.index = 0;
    if (state.mode === "dictate") startRound();
    render();
  }));
  window.dictationLearning = { activate: updateProgress, deactivate: cancelSpeech };
  render();
})();
