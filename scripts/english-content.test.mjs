import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../english-module.js", import.meta.url), "utf8");

class Element {
  constructor(tag = "") {
    this.tagName = tag;
    this.children = [];
    this.style = { setProperty() {} };
    this.attributes = {};
    this.text = "";
  }
  set textContent(value) { this.text = String(value); this.children = []; }
  get textContent() { return this.text + this.children.map(child => child.textContent).join(""); }
  append(...children) { this.children.push(...children); }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener() {}
}

function load(saved = null) {
  let seed = 810031;
  const math = Object.create(Math);
  math.random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 2 ** 32; };
  const context = vm.createContext({
    Math: math, window: {},
    localStorage: { getItem: () => saved },
    document: {
      querySelector: () => new Element(), querySelectorAll: () => [],
      createElement: tag => new Element(tag),
      createTextNode: text => Object.assign(new Element(), { textContent: text })
    }
  });
  // Evaluate the actual lesson code, omitting only browser listener/startup wiring.
  const end = source.lastIndexOf("  elements.stageButtons.forEach((button) => {");
  assert.ok(end > 0);
  vm.runInContext(source.slice(0, end) +
    "globalThis.data = { soundGroups, allWords, runDataChecks, blankWord, appendHighlightedWord, buildEnglishQuestion, renderQuestionCard, createPracticeSession, loadProgress, STORAGE_KEY }; })();", context);
  return context.data;
}

const expected = {
  "a-e": "bake cake fake make rake take wake game name same tame cape tape cane lane mane male pale sale tale",
  "i-e": "ride side wide life wife bike hike like mike dime lime time dine pine wine ripe pipe wipe bite site size",
  "ll-all": "ball call fall hall mall tall wall",
  "ll-ell": "bell dell fell hell sell well",
  "ll-ill": "bill fill gill hill mill pill till will",
  "ll-oll": "doll poll roll toll",
  "ll-ull-u": "dull hull gull",
  "ll-ull-book": "bull full pull",
  ss: "less mess hiss kiss miss boss loss moss toss"
};
const plain = value => JSON.parse(JSON.stringify(value));

test("all requested words belong to their intended spelling and sound groups", () => {
  const data = load();
  assert.deepEqual(plain(data.runDataChecks()), { groups: 36, words: 296, sentences: 46, articles: 20 });
  for (const [id, words] of Object.entries(expected)) {
    const group = data.soundGroups.find(item => item.id === id);
    assert.deepEqual(plain(group.words.map(item => item.word)), words.split(" "));
    assert.deepEqual(plain(group.questionTypes), ["sound", "pattern"]);
  }
});

test("split vowel letters are highlighted and masked separately; old patterns stay contiguous", () => {
  const data = load();
  for (const target of data.allWords) {
    const split = /^[ai]-e$/.test(target.pattern);
    const mask = split ? target.word[0] + "_" + target.word[2] + "_"
      : target.word.replace(target.pattern, "_".repeat(target.pattern.length));
    assert.equal(data.blankWord(target), mask, target.id);
    const container = new Element();
    data.appendHighlightedWord(container, target);
    const word = container.children[0];
    assert.equal(word.textContent, target.word);
    const highlighted = word.children.filter(child => child.className === "english-highlight").map(child => child.textContent);
    assert.deepEqual(highlighted, split ? [target.pattern[0], "e"] : [target.pattern]);
  }
});

test("questions have unique options, audible gap targets and no homophone listening distractors", () => {
  const data = load();
  const pairs = [["sale", "sail"], ["tale", "tail"], ["pale", "pail"], ["see", "sea"]];
  for (let pass = 0; pass < 10; pass += 1) for (const target of data.allWords) {
    for (const type of ["picture", "sound", "pattern", "sentence"]) {
      const question = data.buildEnglishQuestion(target, type);
      assert.equal(question.choices.length, 4);
      assert.equal(new Set(question.choices).size, 4);
      assert.equal(question.choices.filter(choice => choice === question.answer).length, 1);
      if (question.clueType === "word") assert.equal(question.spokenClue, target.word);
      if (question.clueType === "listen") for (const pair of pairs) if (pair.includes(target.word)) {
        assert.ok(!question.choices.some(word => word !== target.word && pair.includes(word)));
      }
      if (expected[target.group.id]) assert.ok(["word", "listen"].includes(question.clueType));
    }
  }
});

test("missing-letter cards provide a hear button and a collapsed parent fallback", () => {
  const data = load();
  const target = data.allWords.find(item => item.id === "a-e:bake");
  const question = data.buildEnglishQuestion(target, "pattern");
  const card = data.renderQuestionCard({ questions: [question], index: 0 }, "practice", () => {});
  assert.ok(card.children.some(child => child.textContent === "🔊 Hear the mystery word"));
  const cue = card.children.find(child => child.tagName === "details");
  assert.ok(cue);
  assert.ok(cue.textContent.includes("bake"));
  assert.ok(!cue.attributes.open);
});

test("every group makes a complete practice session and saved progress keeps stable IDs", () => {
  const data = load();
  for (const group of data.soundGroups) {
    const session = data.createPracticeSession(group);
    assert.equal(session.questions.length, 8);
    for (const question of session.questions) assert.equal(question.target.group.id, group.id);
  }
  assert.equal(data.STORAGE_KEY, "raghav-learning-english-progress-v1");
  const saved = { learned: ["ai:rain", "th:thin", "a-e:cake"], practised: ["ull:full"], read: ["magic-e-1"], articles: ["article-ball"], bestQuiz: 9 };
  assert.deepEqual(plain(load(JSON.stringify(saved)).loadProgress()), saved);
});
