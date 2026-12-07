import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const dataSource = readFileSync(new URL("../dictation-data.js", import.meta.url), "utf8");
const moduleSource = readFileSync(new URL("../dictation-module.js", import.meta.url), "utf8");
const storageKey = "raghav-learning-dictation-20261211-v1";
const expectedWords = "circle write fill colour match draw tick cross trace read look count name more under less letters find What Where Who When Why Which How this that these those same".split(" ");

class Element {
  constructor(tag = "div") {
    this.tagName = tag;
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.dataset = {};
    this.style = {};
    this.className = "";
    this.text = "";
    this.hidden = false;
    this.open = false;
    this.value = "";
    this.classList = { toggle: (name, enabled) => {
      const classes = new Set(this.className.split(/\s+/).filter(Boolean));
      if (enabled) classes.add(name); else classes.delete(name);
      this.className = [...classes].join(" ");
    } };
  }
  set textContent(value) { this.text = String(value); this.children = []; }
  get textContent() { return this.text + this.children.map(child => child.textContent).join(""); }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.text = ""; this.children = children; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  addEventListener(name, handler) { (this.listeners[name] ||= []).push(handler); }
  dispatch(name, event = {}) { (this.listeners[name] || []).forEach(handler => handler({ preventDefault() {}, ...event })); }
  click() { this.dispatch("click"); }
  focus() { this.focused = true; }
  matches(selector) {
    if (selector.startsWith(".")) return this.className.split(/\s+/).includes(selector.slice(1));
    if (selector.startsWith("#")) return this.id === selector.slice(1);
    return this.tagName === selector;
  }
  querySelectorAll(selector) {
    return this.children.flatMap(child => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]);
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
}

function load({ saved = null, blockedStorage = false, audio = true } = {}) {
  const staticNodes = Object.fromEntries(["dictationStage", "progressLabel", "dictationProgress", "dictationProgressFill", "panelDictation", "dictationSets"].map(id => [id, Object.assign(new Element(), { id })]));
  const modes = ["learn", "dictate", "list"].map(mode => Object.assign(new Element("button"), { dataset: { dictationMode: mode } }));
  const sets = ["1", "2", "3", "all", "retry"].map(group => Object.assign(new Element("button"), { dataset: { dictationSet: group } }));
  const storage = new Map([["raghav-learning-english-progress-v1", "existing English progress"]]);
  if (saved !== null) storage.set(storageKey, saved);
  const writes = [];
  const spoken = [];
  let cancellations = 0;
  let seed = 7317;
  const math = Object.create(Math);
  math.random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
  const window = {};
  if (audio) window.speechSynthesis = {
    cancel() { cancellations += 1; },
    getVoices: () => [{ lang: "en-GB", name: "Synthetic English" }],
    speak(utterance) { spoken.push(utterance); }
  };
  const context = vm.createContext({
    window, Math: math,
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    localStorage: {
      getItem(key) { if (blockedStorage) throw new Error("Unavailable"); return storage.get(key) || null; },
      setItem(key, value) { if (blockedStorage) throw new Error("Unavailable"); writes.push(key); storage.set(key, value); }
    },
    document: {
      createElement: tag => new Element(tag),
      querySelector: selector => staticNodes[selector.slice(1)],
      querySelectorAll: selector => selector === "[data-dictation-mode]" ? modes : selector === "[data-dictation-set]" ? sets : []
    }
  });
  vm.runInContext(dataSource, context);
  vm.runInContext(moduleSource, context);
  const root = staticNodes.dictationStage;
  return { root, window, staticNodes, storage, writes, spoken,
    mode: name => modes.find(item => item.dataset.dictationMode === name).click(),
    set: name => sets.find(item => item.dataset.dictationSet === name).click(),
    button(text) {
      const target = root.querySelectorAll("button").find(item => item.textContent === text);
      assert.ok(target, `Button is present: ${text}`);
      return target;
    },
    get cancellations() { return cancellations; }
  };
}

test("dictation includes the exact 30 worksheet words, source case and original teaching examples", () => {
  const app = load();
  const lesson = app.window.dictationLesson;
  assert.equal(lesson.dateLabel, "11 December 2026");
  assert.deepEqual(Array.from(lesson.words, item => item.word), expectedWords);
  assert.equal(new Set(lesson.words.map(item => item.word.toLowerCase())).size, 30);
  lesson.words.forEach((item, index) => {
    assert.equal(item.number, index + 1);
    assert.ok(item.sentence.toLowerCase().includes(item.word.toLowerCase()), item.word);
    assert.ok(item.tip.length > 10, item.word);
  });
  app.set("all");
  for (const word of expectedWords) {
    assert.equal(app.root.querySelector(".dictation-big-word").textContent, word);
    app.button("Next →").click();
  }
  assert.equal(app.root.querySelector(".dictation-big-word").textContent, "circle");
});

test("dictation hides answers until reveal, allows parent marking once and saves only checked results", () => {
  const app = load();
  app.button("Cover & write this word").click();
  assert.equal(app.root.querySelector(".dictation-big-word"), null);
  assert.equal(app.root.querySelector(".dictation-parent-cue").open, false);
  assert.deepEqual(app.writes, []);
  app.button("🔊 Hear the word").click();
  assert.equal(app.spoken.at(-1).text, "circle");
  assert.deepEqual(app.writes, []);
  app.button("Show answer").click();
  assert.equal(app.root.querySelector(".dictation-big-word").textContent, "circle");
  assert.deepEqual(app.writes, []);
  const mark = app.button("Spelled correctly ✓");
  mark.click();
  mark.click();
  assert.deepEqual(JSON.parse(app.storage.get(storageKey)), { circle: "correct" });
  assert.deepEqual(app.writes, [storageKey]);
  assert.equal(app.storage.get("raghav-learning-english-progress-v1"), "existing English progress");
  app.button("See my results →").click();
  assert.ok(app.root.textContent.includes("1 of 1 spelled correctly"));
});

test("typed spelling accepts case and edge spaces, requires the British spelling and rejects blanks", () => {
  const app = load();
  for (let i = 0; i < 3; i += 1) app.button("Next →").click();
  assert.equal(app.root.querySelector(".dictation-big-word").textContent, "colour");
  app.button("Cover & write this word").click();
  const input = app.root.querySelector("input");
  const form = app.root.querySelector("form");
  assert.equal(input.spellcheck, false);
  assert.equal(input.autocomplete, "off");
  assert.equal(input.attributes.autocorrect, "off");
  input.value = "   ";
  form.dispatch("submit");
  assert.deepEqual(app.writes, []);
  assert.equal(app.root.querySelector(".dictation-big-word"), null);
  assert.ok(app.root.textContent.includes("Type a word first."));
  input.value = "color";
  form.dispatch("submit");
  assert.deepEqual(JSON.parse(app.storage.get(storageKey)), { colour: "retry" });
  app.button("See my results →").click();
  app.button("Retry these 1 words").click();
  app.root.querySelector("input").value = " COLOUR ";
  app.root.querySelector("form").dispatch("submit");
  assert.deepEqual(JSON.parse(app.storage.get(storageKey)), { colour: "correct" });
});

test("shuffled ten-word rounds cover their selected set once and retries contain only mistakes", () => {
  const app = load();
  app.set("2");
  app.mode("dictate");
  const seen = [];
  const missed = [];
  for (let i = 0; i < 10; i += 1) {
    assert.equal(app.root.querySelector(".dictation-big-word"), null);
    app.button("Show answer").click();
    const word = app.root.querySelector(".dictation-big-word").textContent;
    seen.push(word);
    if (i < 3) missed.push(word);
    app.button(i < 3 ? "Practise again" : "Spelled correctly ✓").click();
    app.button(i === 9 ? "See my results →" : "Next word →").click();
  }
  assert.deepEqual([...seen].sort(), expectedWords.slice(10, 20).sort());
  assert.equal(new Set(seen).size, 10);
  assert.ok(app.root.textContent.includes("7 of 10 spelled correctly"));
  app.button("Retry these 3 words").click();
  const retryWords = [];
  for (let i = 0; i < 3; i += 1) {
    app.button("Show answer").click();
    retryWords.push(app.root.querySelector(".dictation-big-word").textContent);
    app.button("Spelled correctly ✓").click();
    app.button(i === 2 ? "See my results →" : "Next word →").click();
  }
  assert.deepEqual(retryWords.sort(), missed.sort());
  assert.ok(app.staticNodes.dictationProgress.textContent.includes("10 / 30 spelled correctly · 0 to practise again"));
});

test("saved progress is isolated and validated; unavailable storage and audio remain usable", () => {
  const app = load({ saved: JSON.stringify({ circle: "correct", colour: "retry", unrelated: "correct", write: "invalid" }) });
  assert.equal(app.staticNodes.dictationProgress.textContent, "1 / 30 spelled correctly · 1 to practise again");
  app.set("retry");
  assert.equal(app.root.querySelector(".dictation-big-word").textContent, "colour");
  for (const saved of ["malformed", "null", "[]"]) {
    assert.equal(load({ saved }).staticNodes.dictationProgress.textContent, "0 / 30 spelled correctly · 0 to practise again");
  }
  const unavailable = load({ blockedStorage: true, audio: false });
  unavailable.button("Cover & write this word").click();
  unavailable.button("🔊 Hear the word").click();
  assert.ok(unavailable.root.textContent.includes("Audio is unavailable here"));
  unavailable.button("Show answer").click();
  unavailable.button("Spelled correctly ✓").click();
  assert.ok(unavailable.root.textContent.includes("This browser could not save it for next time"));
  assert.ok(unavailable.staticNodes.dictationProgress.textContent.includes("1 / 30"));
});

test("the Pages build and offline shell include every dictation browser asset", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const build = readFileSync(new URL("./build-pages.mjs", import.meta.url), "utf8");
  const worker = readFileSync(new URL("../service-worker.js", import.meta.url), "utf8");
  for (const name of ["dictation-data.js", "dictation-module.js", "dictation-module.css"]) {
    const reference = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(match => match[1]).find(value => value.startsWith(`./${name}`));
    assert.ok(reference, name);
    assert.ok(build.includes(`"${name}"`), name);
    assert.ok(worker.includes(`"${reference}"`), name);
  }
  assert.ok(html.indexOf("dictation-data.js") < html.indexOf("dictation-module.js"));
});
