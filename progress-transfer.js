(() => {
  const ENGLISH_KEY = "raghav-learning-english-progress-v1";
  const DICTATION_KEY = "raghav-learning-dictation-20261211-v1";
  const SCHOOL_LISTS_KEY = "raghav-learning-school-lists-v1";
  const BACKUP_FORMAT = "raghav-learning-progress";
  const BACKUP_VERSION = 1;
  const MAX_FILE_SIZE = 1024 * 1024;
  const LIST_FIELDS = ["learned", "practised", "read", "articles"];

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function isSafeId(value) {
    return typeof value === "string" && value.length > 0 && value.length <= 200
      && !/[\u0000-\u001f\u007f]/.test(value)
      && !["__proto__", "prototype", "constructor"].includes(value);
  }

  function readEnglish(value) {
    if (!isRecord(value) || Object.keys(value).some(key => ![...LIST_FIELDS, "bestQuiz"].includes(key))) {
      throw new Error("The English progress in this backup is not supported.");
    }
    const result = {};
    for (const field of LIST_FIELDS) {
      const items = value[field] === undefined ? [] : value[field];
      if (!Array.isArray(items) || items.length > 10000 || !items.every(isSafeId)) {
        throw new Error("The English progress in this backup is not valid.");
      }
      result[field] = [...new Set(items)];
    }
    const bestQuiz = value.bestQuiz === undefined ? 0 : value.bestQuiz;
    if (!Number.isInteger(bestQuiz) || bestQuiz < 0 || bestQuiz > 10) {
      throw new Error("The English quiz result in this backup is not valid.");
    }
    result.bestQuiz = bestQuiz;
    return result;
  }

  function readDictation(value) {
    if (!isRecord(value) || Object.keys(value).length > 10000) {
      throw new Error("The dictation progress in this backup is not valid.");
    }
    const result = Object.create(null);
    for (const [id, status] of Object.entries(value)) {
      if (!isSafeId(id) || !["correct", "retry"].includes(status)) {
        throw new Error("The dictation progress in this backup is not valid.");
      }
      result[id] = status;
    }
    return result;
  }

  function readSchoolLists(value) {
    if (!Array.isArray(value) || value.length > 30) {
      throw new Error("The school word lists in this backup are not valid.");
    }
    const seenIds = new Set();
    return value.map(list => {
      if (!isRecord(list) || Object.keys(list).some(key => !["id", "title", "date", "words", "results"].includes(key))
        || typeof list.id !== "string" || !/^[a-z0-9-]{1,80}$/.test(list.id) || seenIds.has(list.id)
        || typeof list.title !== "string" || !list.title.trim() || list.title.length > 60
        || typeof list.date !== "string" || (list.date && !/^\d{4}-\d{2}-\d{2}$/.test(list.date))
        || !Array.isArray(list.words) || list.words.length < 1 || list.words.length > 100
        || !list.words.every(word => typeof word === "string")) {
        throw new Error("The school word lists in this backup are not valid.");
      }
      // Match the word-list editor's splitting, spelling and duplicate rules.
      const words = list.words.join("\n").split(/[\n,]+/).map(word => word.trim()).filter(Boolean);
      if (words.length !== list.words.length
        || words.some(word => word.length > 40 || !/^[\p{L}]+(?:[-'’][\p{L}]+)*$/u.test(word))
        || new Set(words.map(word => word.toLocaleLowerCase())).size !== words.length) {
        throw new Error("The school word lists in this backup are not valid.");
      }
      if (list.results !== undefined && (!isRecord(list.results)
        || Object.entries(list.results).some(([word, result]) =>
          !list.words.some(item => item.toLocaleLowerCase() === word) || !["correct", "retry"].includes(result)))) {
        throw new Error("The school word lists in this backup are not valid.");
      }
      seenIds.add(list.id);
      const result = { id: list.id, title: list.title, date: list.date, words: [...list.words] };
      if (list.results !== undefined) result.results = Object.assign(Object.create(null), list.results);
      return result;
    });
  }

  function sameSchoolList(first, second) {
    if (first.id !== second.id || first.title !== second.title || first.date !== second.date
      || first.words.length !== second.words.length
      || first.words.some((word, index) => word !== second.words[index])) return false;
    const firstResults = first.results || {};
    const secondResults = second.results || {};
    return Object.keys(firstResults).length === Object.keys(secondResults).length
      && Object.entries(firstResults).every(([word, result]) => Object.hasOwn(secondResults, word) && secondResults[word] === result);
  }

  function parseStored(raw, reader) {
    if (raw === null) return null;
    try {
      return reader(JSON.parse(raw));
    } catch {
      throw new Error("Saved progress on this device could not be read. No progress was changed.");
    }
  }

  function readCurrent(storage) {
    let englishRaw;
    let dictationRaw;
    let schoolListsRaw;
    try {
      englishRaw = storage.getItem(ENGLISH_KEY);
      dictationRaw = storage.getItem(DICTATION_KEY);
      schoolListsRaw = storage.getItem(SCHOOL_LISTS_KEY);
    } catch {
      throw new Error("This browser could not access saved progress. No progress was changed.");
    }
    return {
      raw: { english: englishRaw, dictation: dictationRaw, schoolLists: schoolListsRaw },
      english: parseStored(englishRaw, readEnglish),
      dictation: parseStored(dictationRaw, readDictation),
      schoolLists: parseStored(schoolListsRaw, readSchoolLists)
    };
  }

  function createBackup(storage) {
    const current = readCurrent(storage);
    return {
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      data: { english: current.english, dictation: current.dictation, schoolLists: current.schoolLists }
    };
  }

  function parseBackup(text) {
    if (typeof text !== "string" || text.length > MAX_FILE_SIZE) {
      throw new Error("Choose a Learning progress backup smaller than 1 MB.");
    }
    let value;
    try {
      value = JSON.parse(text);
    } catch {
      throw new Error("This file is not a valid Learning progress backup.");
    }
    if (!isRecord(value) || value.format !== BACKUP_FORMAT || value.version !== BACKUP_VERSION
      || !isRecord(value.data) || Object.keys(value.data).some(key => !["english", "dictation", "schoolLists"].includes(key))
      || !("english" in value.data) || !("dictation" in value.data)) {
      throw new Error("This file is not a supported Learning progress backup.");
    }
    return {
      english: value.data.english === null ? null : readEnglish(value.data.english),
      dictation: value.data.dictation === null ? null : readDictation(value.data.dictation),
      schoolLists: value.data.schoolLists == null ? null : readSchoolLists(value.data.schoolLists)
    };
  }

  function inspectImport(storage, backup) {
    const current = readCurrent(storage);
    const conflicts = [];
    if (current.dictation && backup.dictation) {
      for (const [id, status] of Object.entries(backup.dictation)) {
        if (Object.hasOwn(current.dictation, id) && current.dictation[id] !== status) conflicts.push(id);
      }
    }
    const schoolListConflicts = [];
    if (current.schoolLists && backup.schoolLists) {
      const existing = new Map(current.schoolLists.map(list => [list.id, list]));
      for (const list of backup.schoolLists) {
        const prior = existing.get(list.id);
        if (prior && !sameSchoolList(prior, list)) schoolListConflicts.push(list.id);
      }
    }
    return { current, conflicts, schoolListConflicts };
  }

  function combineEnglish(current, incoming) {
    if (!incoming) return null;
    if (!current) return incoming;
    const result = {};
    for (const field of LIST_FIELDS) result[field] = [...new Set([...current[field], ...incoming[field]])];
    result.bestQuiz = Math.max(current.bestQuiz, incoming.bestQuiz);
    return result;
  }

  function combineDictation(current, incoming, conflictChoice) {
    if (!incoming) return null;
    const result = Object.assign(Object.create(null), current || {});
    for (const [id, status] of Object.entries(incoming)) {
      if (!Object.hasOwn(result, id) || conflictChoice === "backup") result[id] = status;
    }
    return result;
  }

  function combineSchoolLists(current, incoming, conflictChoice) {
    if (!incoming) return null;
    const combined = new Map((current || []).map(list => [list.id, list]));
    for (const list of incoming) {
      if (!combined.has(list.id) || conflictChoice === "backup") combined.set(list.id, list);
    }
    if (combined.size > 30) {
      throw new Error("The combined backup contains more than 30 school lists. Remove some lists on this device before importing.");
    }
    return [...combined.values()];
  }

  function applyImport(storage, backup, review, conflictChoice) {
    const latest = inspectImport(storage, backup);
    if (latest.current.raw.english !== review.current.raw.english
      || latest.current.raw.dictation !== review.current.raw.dictation
      || latest.current.raw.schoolLists !== review.current.raw.schoolLists) {
      throw new Error("Saved progress changed after review. Choose the file again before importing.");
    }
    if ((latest.conflicts.length || latest.schoolListConflicts.length) && !["current", "backup"].includes(conflictChoice)) {
      throw new Error("Choose which results or school lists to keep when they differ.");
    }
    const writes = [];
    const english = combineEnglish(latest.current.english, backup.english);
    const dictation = combineDictation(latest.current.dictation, backup.dictation, conflictChoice);
    const schoolLists = combineSchoolLists(latest.current.schoolLists, backup.schoolLists, conflictChoice);
    if (english !== null) writes.push({ key: ENGLISH_KEY, value: JSON.stringify(english), previous: latest.current.raw.english });
    if (dictation !== null) writes.push({ key: DICTATION_KEY, value: JSON.stringify(dictation), previous: latest.current.raw.dictation });
    if (schoolLists !== null) writes.push({ key: SCHOOL_LISTS_KEY, value: JSON.stringify(schoolLists), previous: latest.current.raw.schoolLists });
    const completed = [];
    try {
      for (const write of writes) {
        storage.setItem(write.key, write.value);
        completed.push(write);
      }
    } catch {
      let rollbackFailed = false;
      for (const write of completed.reverse()) {
        try {
          if (write.previous === null) storage.removeItem(write.key);
          else storage.setItem(write.key, write.previous);
        } catch {
          rollbackFailed = true;
        }
      }
      if (rollbackFailed) {
        throw new Error("The browser could not finish or fully undo the import. Your backup file is unchanged. Please keep it and try again after freeing storage.");
      }
      throw new Error("The browser could not save the import. Your previous progress and backup file are unchanged.");
    }
    return { english, dictation, schoolLists };
  }

  window.learningProgressTransfer = {
    ENGLISH_KEY, DICTATION_KEY, SCHOOL_LISTS_KEY, MAX_FILE_SIZE,
    createBackup, parseBackup, inspectImport, applyImport
  };

  const root = document.querySelector("#parentStage");
  if (!root) return;

  function element(tag, className, label) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (label !== undefined) item.textContent = label;
    return item;
  }

  function action(label, handler) {
    const item = element("button", "transfer-button", label);
    item.type = "button";
    item.addEventListener("click", handler);
    return item;
  }

  const section = element("section", "transfer-card");
  section.setAttribute("aria-labelledby", "transferHeading");
  const title = element("h2", "transfer-heading", "Keep your learning progress");
  title.id = "transferHeading";
  section.append(title);
  section.append(element("p", "transfer-copy", "Save progress and school word lists, or bring them from the older Learning site. Your file stays with you."));
  const status = element("p", "transfer-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const exportButton = action("Download progress backup", () => {
    try {
      const backup = createBackup(localStorage);
      const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "learning-progress.json";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = "Backup ready. Keep this file somewhere you can find it again.";
    } catch (error) {
      status.textContent = error.message || "Could not create the backup on this browser.";
    }
  });
  section.append(exportButton);

  if (root.dataset.transferMode !== "export") {
    const restore = element("div", "transfer-restore");
    restore.append(element("h3", "", "Bring progress to this app"));
    restore.append(element("p", "transfer-copy", "On the older Learning site, download a progress backup. Then choose it here. Existing progress will be combined."));
    const oldSite = element("a", "transfer-link", "Open the older Learning site to download a backup");
    oldSite.href = "https://vinayvinkumar.github.io/raghav-learning/progress-export.html";
    oldSite.target = "_blank";
    oldSite.rel = "noopener noreferrer";
    restore.append(oldSite);
    const fileLabel = element("label", "transfer-label", "Choose a Learning progress backup");
    fileLabel.htmlFor = "transferFile";
    const fileInput = element("input", "transfer-file");
    fileInput.type = "file";
    fileInput.id = "transferFile";
    fileInput.accept = ".json,application/json";
    const reviewArea = element("div", "transfer-review");
    reviewArea.setAttribute("aria-live", "polite");
    let pending = null;
    let selectionNumber = 0;

    fileInput.addEventListener("change", async () => {
      const selection = ++selectionNumber;
      pending = null;
      reviewArea.replaceChildren();
      status.textContent = "";
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        if (file.size > MAX_FILE_SIZE) throw new Error("Choose a Learning progress backup smaller than 1 MB.");
        const text = await file.text();
        if (selection !== selectionNumber) return;
        const backup = parseBackup(text);
        const review = inspectImport(localStorage, backup);
        pending = { backup, review };
        const englishCount = backup.english ? backup.english.learned.length : 0;
        const dictationCount = backup.dictation ? Object.keys(backup.dictation).length : 0;
        const schoolListCount = backup.schoolLists ? backup.schoolLists.length : 0;
        reviewArea.append(element("p", "transfer-summary", "Backup contains " + englishCount + " learned English words, " + dictationCount + " checked dictation words and " + schoolListCount + " school word lists."));
        if (!backup.english && !backup.dictation && !schoolListCount) reviewArea.append(element("p", "transfer-copy", "This backup contains no saved progress or school word lists yet."));
        let conflictInputs = [];
        if (review.conflicts.length || review.schoolListConflicts.length) {
          const fieldset = element("fieldset", "transfer-conflicts");
          fieldset.append(element("legend", "", review.conflicts.length + " dictation results and " + review.schoolListConflicts.length + " school word lists differ. Which versions should be kept?"));
          for (const [value, label] of [["current", "Keep versions already on this device"], ["backup", "Use versions from the backup"]]) {
            const row = element("label", "transfer-choice");
            const input = element("input", "");
            input.type = "radio";
            input.name = "transferConflicts";
            input.value = value;
            input.required = true;
            row.append(input, document.createTextNode(label));
            fieldset.append(row);
            conflictInputs.push(input);
          }
          reviewArea.append(fieldset);
        }
        const importButton = action("Import and reload", () => {
          if (!pending) return;
          try {
            const choice = conflictInputs.find(input => input.checked)?.value;
            applyImport(localStorage, pending.backup, pending.review, choice);
            pending = null;
            status.textContent = "Progress imported. Reloading to show it in your lessons.";
            window.location.reload();
          } catch (error) {
            status.textContent = error.message || "Could not import this backup. No progress was changed.";
          }
        });
        reviewArea.append(importButton);
      } catch (error) {
        if (selection === selectionNumber) status.textContent = error.message || "Could not read that backup file.";
      }
    });
    restore.append(fileLabel, fileInput, reviewArea);
    section.append(restore);
  }
  section.append(status);
  root.append(section);
})();
