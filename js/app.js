// HSK1 Chinese Learning App
(function () {
  "use strict";

  const LANG_KEY = "study-language";
  const STORAGE_KEY = "hsk1-learned-words";
  const VOCAB_LEVEL_KEY = "hsk-vocab-level";
  const VOCAB_TOPIC_KEY = "hsk-vocab-topic";
  const VOCAB_PART_KEY = "hsk-vocab-part";
  const SENTENCE_SETTINGS_KEY = "hsk1-sentence-settings";
  const SENTENCE_MASTERED_KEY = "hsk1-sentence-mastered";
  const SENTENCE_PROGRESS_KEY = "hsk1-sentence-progress";
  const SENTENCE_LAST_SCORE_KEY = "hsk1-sentence-last-score";
  const EN_STORAGE_KEY = "en-learned-words";
  const EN_VOCAB_LEVEL_KEY = "en-vocab-level";
  const EN_VOCAB_TOPIC_KEY = "en-vocab-topic";
  const EN_VOCAB_PART_KEY = "en-vocab-part";
  const TOPIC_PART_SIZE = 36;
  const TOPIC_SECTIONS = ["learn", "pronounce", "quiz", "typing"];
  const EN_SENTENCE_SETTINGS_KEY = "en-sentence-settings";
  const EN_SENTENCE_MASTERED_KEY = "en-sentence-mastered";
  const EN_SENTENCE_PROGRESS_KEY = "en-sentence-progress";
  const EN_SENTENCE_LAST_SCORE_KEY = "en-sentence-last-score";
  const DEFAULT_SPEECH_RATE = 0.65;
  const SLOW_SPEECH_RATE = 0.45;

  let studyLang = loadStudyLang();
  let vocabLevel = loadVocabLevel();
  let vocabTopic = "all";
  let vocabPart = "all";
  let learnedWords = loadLearned();
  let sentenceMastered = loadSentenceMastered();
  let sentenceProgress = loadSentenceProgress();
  let sentenceSettings = loadSentenceSettings();
  let sentenceShowMeaning = false;
  let pronounceIndex = 0;
  let quizState = null;
  let sentenceQuizState = null;
  let typingState = null;
  let chineseVoice = null;
  let englishVoice = null;
  let grammarGroup = "tenses";
  let grammarLevel = "a1a2";

  function isEnglish() {
    return studyLang === "en";
  }

  function englishLevelLabel(level) {
    return { 1: "A1", 2: "A2", 3: "B1", 4: "B2" }[level] || `Cấp ${level}`;
  }

  function chineseSentenceCourses(level) {
    if (level === "2") return HSK2_SENTENCE_COURSES;
    if (level === "3") return HSK3_SENTENCE_COURSES;
    return HSK1_SENTENCE_COURSES;
  }

  function getSentenceCourses() {
    if (isEnglish()) return EN_SENTENCE_COURSES;
    return chineseSentenceCourses(sentenceSettings.level);
  }

  function getSentencePool() {
    return getSentenceCourses().flatMap(course =>
      course.sentences.map((sentence, index) => ({
        ...sentence,
        courseId: course.courseId,
        courseTitle: course.courseTitle,
        sentenceId: `${course.courseId}:${index}`
      }))
    );
  }

  function storageKey(zhKey, enKey) {
    return isEnglish() ? enKey : zhKey;
  }
  let currentPinyinAudio = null;
  let playingPinyinCard = null;
  let activePinyinTab = "initials";

  function speak(text, rate = DEFAULT_SPEECH_RATE) {
    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isEnglish() ? "en-US" : "zh-CN";
    utterance.rate = isEnglish() ? Math.min(rate + 0.2, 1) : rate;
    const voice = isEnglish() ? getEnglishVoice() : getChineseVoice();
    if (voice) utterance.voice = voice;
    speechSynthesis.speak(utterance);
  }

  function initSpeech() {
    if (!("speechSynthesis" in window)) return;

    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      chineseVoice = voices.find(v => v.lang === "zh-CN") || voices.find(v => v.lang.startsWith("zh")) || null;
      englishVoice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang.startsWith("en")) || null;
    };

    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }

  function getChineseVoice() {
    const voices = speechSynthesis.getVoices();
    return (
      voices.find(v => v.lang === "zh-CN") ||
      voices.find(v => v.lang.startsWith("zh") && !/tw|hk|mo/i.test(v.lang)) ||
      chineseVoice
    );
  }

  function getEnglishVoice() {
    const voices = speechSynthesis.getVoices();
    return (
      voices.find(v => v.lang === "en-US") ||
      voices.find(v => v.lang.startsWith("en")) ||
      englishVoice
    );
  }

  function flashAudioBtn(btn) {
    if (!btn) return;
    btn.classList.add("playing");
    setTimeout(() => btn.classList.remove("playing"), 800);
  }

  function showPinyinAudioError(show) {
    const el = document.getElementById("pinyin-audio-error");
    if (el) el.classList.toggle("hidden", !show);
  }

  function clearPlayingPinyinCard() {
    if (playingPinyinCard) {
      playingPinyinCard.classList.remove("playing");
      playingPinyinCard = null;
    }
  }

  function playPinyinAudio(filename, cardEl) {
    if (currentPinyinAudio) {
      currentPinyinAudio.pause();
      currentPinyinAudio = null;
    }
    clearPlayingPinyinCard();
    showPinyinAudioError(false);

    const audio = new Audio(`audio/pinyin/${filename}`);
    currentPinyinAudio = audio;

    if (cardEl) {
      playingPinyinCard = cardEl;
      cardEl.classList.add("playing");
    }

    const cleanup = () => {
      if (currentPinyinAudio === audio) currentPinyinAudio = null;
      clearPlayingPinyinCard();
    };

    audio.addEventListener("ended", cleanup);
    audio.addEventListener("pause", () => {
      if (audio.ended) return;
      cleanup();
    });

    audio.play().catch(() => {
      cleanup();
      showPinyinAudioError(true);
    });

    return audio;
  }

  function renderPinyinCard(item, options = {}) {
    const toneMark = options.toneMark ? `<div class="pinyin-tone-mark">${item.mark}</div>` : "";
    const example = item.example ? `<div class="pinyin-example">${item.example}</div>` : "";
    const tip = item.tip ? `<div class="pinyin-tip">${item.tip}</div>` : "";

    return `
      <button type="button" class="pinyin-card" data-audio="${item.audio}" aria-label="Nghe ${item.display}">
        <div class="pinyin-display">${item.display}</div>
        ${toneMark}
        ${example}
        ${tip}
      </button>
    `;
  }

  function bindPinyinCards(container) {
    if (!container) return;
    container.querySelectorAll(".pinyin-card").forEach(card => {
      card.addEventListener("click", () => {
        playPinyinAudio(card.dataset.audio, card);
      });
    });
  }

  function renderGroupedPinyin(items, groupDefs, groupOrder, groupField) {
    const seenAudio = new Set();
    let html = "";

    groupOrder.forEach(groupKey => {
      const groupItems = items.filter(item => {
        if (item[groupField] !== groupKey) return false;
        if (seenAudio.has(item.audio)) return false;
        seenAudio.add(item.audio);
        return true;
      });
      if (!groupItems.length) return;

      const group = groupDefs[groupKey];
      html += `
        <div class="pinyin-group-block">
          <p class="pinyin-group-title">${group.label}</p>
          <p class="pinyin-group-subtitle">${group.labelVi}</p>
          <div class="pinyin-grid">${groupItems.map(item => renderPinyinCard(item)).join("")}</div>
        </div>
      `;
    });

    return html;
  }

  function renderPinyinInitials() {
    const panel = document.getElementById("pinyin-panel-initials");
    if (!panel) return;

    const groupOrder = ["bilabial", "labiodental", "non_labial"];
    panel.innerHTML = renderGroupedPinyin(
      PINYIN_INITIALS,
      PINYIN_INITIAL_LABIAL_GROUPS,
      groupOrder,
      "labialType"
    );
    bindPinyinCards(panel);
  }

  function renderPinyinFinals() {
    const panel = document.getElementById("pinyin-panel-finals");
    if (!panel) return;

    const groupOrder = ["rounded", "unrounded", "mixed_special"];
    panel.innerHTML = renderGroupedPinyin(
      PINYIN_FINALS,
      PINYIN_FINAL_LIP_GROUPS,
      groupOrder,
      "lipShapeType"
    );
    bindPinyinCards(panel);
  }

  function renderPinyinTones() {
    const panel = document.getElementById("pinyin-panel-tones");
    if (!panel) return;

    panel.innerHTML = `
      <p class="pinyin-group-title">4 thanh điệu · 声调 (ví dụ: ma)</p>
      <div class="pinyin-grid">
        ${PINYIN_TONES.map(item => renderPinyinCard(item, { toneMark: true })).join("")}
      </div>
    `;
    bindPinyinCards(panel);
  }

  function switchPinyinTab(tab) {
    activePinyinTab = tab;

    document.querySelectorAll(".pinyin-tab").forEach(btn => {
      const isActive = btn.dataset.pinyinTab === tab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    document.querySelectorAll(".pinyin-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === `pinyin-panel-${tab}`);
    });
  }

  function setupPinyin() {
    renderPinyinInitials();
    renderPinyinFinals();
    renderPinyinTones();

    document.querySelectorAll(".pinyin-tab").forEach(btn => {
      btn.addEventListener("click", () => switchPinyinTab(btn.dataset.pinyinTab));
    });
  }

  function wordId(word) {
    return String(word.id);
  }

  function isLearned(word) {
    if (learnedWords.has(wordId(word))) return true;
    return !isEnglish() && learnedWords.has(word.hanzi);
  }

  function getVocabSource() {
    return isEnglish() ? EN_VOCABULARY : HSK_VOCABULARY;
  }

  function getLevelVocabulary() {
    const source = getVocabSource();
    if (vocabLevel === "all") return source;
    return source.filter(word => word.level === Number(vocabLevel));
  }

  function topicOf(word) {
    const map = isEnglish() ? EN_WORD_TOPICS : HSK_WORD_TOPICS;
    return map[word.id] || "other";
  }

  function getTopicVocabulary(topic = vocabTopic) {
    const words = getLevelVocabulary();
    if (topic === "all") return words;
    return words.filter(word => topicOf(word) === topic);
  }

  function getTopicPartCount(topic = vocabTopic) {
    if (topic === "all") return 1;
    return Math.max(1, Math.ceil(getTopicVocabulary(topic).length / TOPIC_PART_SIZE));
  }

  function getActiveVocabulary() {
    const words = getTopicVocabulary();
    if (vocabTopic === "all" || vocabPart === "all") return words;
    const start = (Number(vocabPart) - 1) * TOPIC_PART_SIZE;
    return words.slice(start, start + TOPIC_PART_SIZE);
  }

  function availableTopics() {
    const counts = {};
    getLevelVocabulary().forEach(word => {
      const topic = topicOf(word);
      counts[topic] = (counts[topic] || 0) + 1;
    });
    return VOCAB_TOPIC_ORDER.filter(topic => counts[topic]).map(topic => ({
      topic,
      count: counts[topic],
      learned: getLevelVocabulary().filter(word => topicOf(word) === topic && isLearned(word)).length
    }));
  }

  function ensureVocabTopic() {
    const topics = availableTopics();
    if (vocabTopic !== "all" && !topics.some(item => item.topic === vocabTopic)) {
      vocabTopic = topics[0]?.topic || "all";
    }
    const partCount = getTopicPartCount();
    if (vocabTopic === "all" || partCount <= 1) {
      vocabPart = "all";
    } else if (vocabPart !== "all" && (Number(vocabPart) < 1 || Number(vocabPart) > partCount)) {
      vocabPart = "1";
    } else if (vocabPart !== "all" && !vocabPart) {
      vocabPart = "1";
    }
  }

  function loadStudyLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" ? "en" : "zh";
  }

  function saveStudyLang() {
    localStorage.setItem(LANG_KEY, studyLang);
  }

  function loadVocabLevel() {
    const saved = localStorage.getItem(storageKey(VOCAB_LEVEL_KEY, EN_VOCAB_LEVEL_KEY));
    const allowed = isEnglish() ? ["1", "2", "3", "4", "all"] : ["1", "2", "3", "4", "5", "6", "all"];
    return allowed.includes(saved) ? saved : "1";
  }

  function saveVocabLevel() {
    localStorage.setItem(storageKey(VOCAB_LEVEL_KEY, EN_VOCAB_LEVEL_KEY), vocabLevel);
  }

  function loadVocabTopic() {
    return localStorage.getItem(storageKey(VOCAB_TOPIC_KEY, EN_VOCAB_TOPIC_KEY)) || "greetings";
  }

  function saveVocabTopic() {
    localStorage.setItem(storageKey(VOCAB_TOPIC_KEY, EN_VOCAB_TOPIC_KEY), vocabTopic);
    localStorage.setItem(storageKey(VOCAB_PART_KEY, EN_VOCAB_PART_KEY), vocabPart);
  }

  function loadVocabPart() {
    return localStorage.getItem(storageKey(VOCAB_PART_KEY, EN_VOCAB_PART_KEY)) || "1";
  }

  // --- Storage ---
  function loadLearned() {
    try {
      return new Set(JSON.parse(localStorage.getItem(storageKey(STORAGE_KEY, EN_STORAGE_KEY)) || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveLearned() {
    localStorage.setItem(storageKey(STORAGE_KEY, EN_STORAGE_KEY), JSON.stringify([...learnedWords]));
    updateProgressBadge();
  }

  function loadSentenceMastered() {
    try {
      return new Set(JSON.parse(localStorage.getItem(storageKey(SENTENCE_MASTERED_KEY, EN_SENTENCE_MASTERED_KEY)) || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveSentenceMastered() {
    localStorage.setItem(storageKey(SENTENCE_MASTERED_KEY, EN_SENTENCE_MASTERED_KEY), JSON.stringify([...sentenceMastered]));
  }

  function loadSentenceProgress() {
    try {
      return JSON.parse(localStorage.getItem(storageKey(SENTENCE_PROGRESS_KEY, EN_SENTENCE_PROGRESS_KEY)) || "{}");
    } catch {
      return {};
    }
  }

  function saveSentenceProgress() {
    localStorage.setItem(storageKey(SENTENCE_PROGRESS_KEY, EN_SENTENCE_PROGRESS_KEY), JSON.stringify(sentenceProgress));
  }

  function loadSentenceSettings() {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey(SENTENCE_SETTINGS_KEY, EN_SENTENCE_SETTINGS_KEY)) || "{}");
      const level = ["1", "2", "3"].includes(parsed.level) ? parsed.level : "1";
      const courses = isEnglish() ? EN_SENTENCE_COURSES : chineseSentenceCourses(level);
      return {
        mode: parsed.mode === "random" ? "random" : "course",
        level,
        courseId: parsed.courseId || courses[0]?.courseId || ""
      };
    } catch {
      const courses = isEnglish() ? EN_SENTENCE_COURSES : HSK1_SENTENCE_COURSES;
      return {
        mode: "course",
        level: "1",
        courseId: courses[0]?.courseId || ""
      };
    }
  }

  function saveSentenceSettings() {
    localStorage.setItem(storageKey(SENTENCE_SETTINGS_KEY, EN_SENTENCE_SETTINGS_KEY), JSON.stringify(sentenceSettings));
  }

  function updateProgressBadge() {
    const el = document.getElementById("learned-count");
    if (el) el.textContent = getActiveVocabulary().filter(isLearned).length;
  }

  // --- Navigation ---
  function showSection(name) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));

    const section = document.getElementById(name);
    const btn = document.querySelector(`.nav-btn[data-section="${name}"]`);
    if (section) section.classList.add("active");
    if (btn) btn.classList.add("active");

    document.getElementById("vocab-level-bar")?.classList.toggle("hidden", name === "grammar" || name === "sentence");
    const showSentenceLevels = name === "sentence" && !isEnglish();
    document.getElementById("sentence-level-bar")?.classList.toggle("hidden", !showSentenceLevels);
    const showTopics = TOPIC_SECTIONS.includes(name);
    document.getElementById("vocab-topic-bar")?.classList.toggle("hidden", !showTopics);
    document.getElementById("vocab-part-bar")?.classList.toggle("hidden", !showTopics || vocabTopic === "all" || getTopicPartCount() <= 1);

    if (TOPIC_SECTIONS.includes(name)) {
      renderVocabTopicButtons();
      renderVocabPartButtons();
    }

    if (window.HSK1Surprise) {
      window.HSK1Surprise.setActiveSection(name);
    }
  }

  function setupNavigation() {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => showSection(btn.dataset.section));
    });

    document.querySelectorAll("[data-goto]").forEach(btn => {
      btn.addEventListener("click", () => showSection(btn.dataset.goto));
    });
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getGrammarItems() {
    if (typeof EN_GRAMMAR === "undefined") return [];
    const pack =
      grammarLevel === "b1" ? EN_GRAMMAR.b1 :
      grammarLevel === "b2" ? EN_GRAMMAR.b2 :
      EN_GRAMMAR;
    if (!pack) return [];
    return grammarGroup === "structures" ? pack.structures : pack.tenses;
  }

  function renderGrammar() {
    const jump = document.getElementById("grammar-jump");
    const list = document.getElementById("grammar-list");
    if (!jump || !list) return;

    const items = getGrammarItems();
    jump.innerHTML = items
      .map(
        item =>
          `<button type="button" class="grammar-jump-btn" data-grammar-jump="${escapeHtml(item.id)}">${escapeHtml(item.title)}</button>`
      )
      .join("");

    list.innerHTML = items
      .map(item => {
        const formulas = (item.formulas || [])
          .map(
            formula =>
              `<div class="grammar-formula"><strong>${escapeHtml(formula.label)}</strong><span>${escapeHtml(formula.pattern)}</span></div>`
          )
          .join("");
        const signals = (item.signals || [])
          .map(signal => `<span class="grammar-signal">${escapeHtml(signal)}</span>`)
          .join("");
        const examples = (item.examples || [])
          .map(
            example =>
              `<button type="button" class="grammar-example" data-speak="${escapeHtml(example.en)}">
                <span class="grammar-example-en">${escapeHtml(example.en)}</span>
                <span class="grammar-example-vi">${escapeHtml(example.vi)}</span>
              </button>`
          )
          .join("");
        const notes = (item.notes || []).map(note => `<li>${escapeHtml(note)}</li>`).join("");
        const mistakes = (item.mistakes || [])
          .map(
            mistake =>
              `<li><span class="grammar-wrong">${escapeHtml(mistake.wrong)}</span> → <span class="grammar-right">${escapeHtml(mistake.right)}</span><br>${escapeHtml(mistake.note)}</li>`
          )
          .join("");

        return `<article class="grammar-card" id="grammar-${escapeHtml(item.id)}">
          <h3>${escapeHtml(item.title)}</h3>
          <p class="grammar-card-en">${escapeHtml(item.titleEn)}</p>
          <p class="grammar-use">${escapeHtml(item.use)}</p>
          <p class="grammar-block-title">Công thức</p>
          <div class="grammar-formulas">${formulas}</div>
          <p class="grammar-block-title">Dấu hiệu</p>
          <div class="grammar-signals">${signals}</div>
          <p class="grammar-block-title">Ví dụ · bấm để nghe</p>
          <div class="grammar-examples">${examples}</div>
          ${notes ? `<p class="grammar-block-title">Ghi nhớ</p><ul class="grammar-notes">${notes}</ul>` : ""}
          ${mistakes ? `<p class="grammar-block-title">Lỗi hay gặp</p><ul class="grammar-mistakes">${mistakes}</ul>` : ""}
        </article>`;
      })
      .join("");
  }

  function setupGrammar() {
    document.querySelectorAll("[data-grammar-level]").forEach(btn => {
      btn.addEventListener("click", () => {
        grammarLevel = ["b1", "b2"].includes(btn.dataset.grammarLevel) ? btn.dataset.grammarLevel : "a1a2";
        document.querySelectorAll("[data-grammar-level]").forEach(tab => {
          const active = tab.dataset.grammarLevel === grammarLevel;
          tab.classList.toggle("active", active);
          tab.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderGrammar();
      });
    });

    document.querySelectorAll("[data-grammar-group]").forEach(btn => {
      btn.addEventListener("click", () => {
        grammarGroup = btn.dataset.grammarGroup === "structures" ? "structures" : "tenses";
        document.querySelectorAll("[data-grammar-group]").forEach(tab => {
          const active = tab.dataset.grammarGroup === grammarGroup;
          tab.classList.toggle("active", active);
          tab.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderGrammar();
      });
    });

    document.getElementById("grammar-jump")?.addEventListener("click", event => {
      const btn = event.target.closest("[data-grammar-jump]");
      if (!btn) return;
      document.getElementById(`grammar-${btn.dataset.grammarJump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.getElementById("grammar-list")?.addEventListener("click", event => {
      const example = event.target.closest("[data-speak]");
      if (example) speak(example.dataset.speak);
    });

    renderGrammar();
  }

  // --- Vocabulary grid ---
  function renderVocabGrid(filter = "") {
    const grid = document.getElementById("vocab-grid");
    if (!grid) return;

    const q = filter.toLowerCase().trim();
    const pool = q ? getLevelVocabulary() : getActiveVocabulary();
    const filtered = q
      ? pool.filter(
          w =>
            w.hanzi.toLowerCase().includes(q) ||
            w.pinyin.toLowerCase().includes(q) ||
            w.vietnamese.toLowerCase().includes(q)
        )
      : pool;

    grid.innerHTML = filtered
      .map(
        word => `
      <div class="vocab-card ${isLearned(word) ? "learned" : ""}" data-id="${wordId(word)}">
        <button class="learn-btn ${isLearned(word) ? "learned" : ""}" data-id="${wordId(word)}" title="Đánh dấu đã nhớ">✓</button>
        <div class="hanzi">${word.hanzi}</div>
        <div class="pinyin">${word.pinyin}</div>
        <div class="vietnamese">${word.vietnamese}</div>
        ${vocabLevel === "all" && word.level ? `<div class="vocab-level">${isEnglish() ? englishLevelLabel(word.level) : `HSK${word.level}`}</div>` : ""}
      </div>
    `
      )
      .join("");

    grid.querySelectorAll(".vocab-card").forEach(card => {
      card.addEventListener("click", e => {
        if (e.target.classList.contains("learn-btn")) return;
        const word = getActiveVocabulary().find(item => wordId(item) === card.dataset.id);
        if (word) speak(word.hanzi);
      });
    });

    grid.querySelectorAll(".learn-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const word = getActiveVocabulary().find(item => wordId(item) === btn.dataset.id);
        if (!word) return;
        if (isLearned(word)) {
          learnedWords.delete(wordId(word));
          learnedWords.delete(word.hanzi);
        } else {
          learnedWords.add(wordId(word));
        }

        saveLearned();
        renderVocabTopicButtons();
        renderVocabGrid(document.getElementById("search-input")?.value || "");
      });
    });
  }

  function setupSearch() {
    const input = document.getElementById("search-input");
    if (input) {
      input.addEventListener("input", () => renderVocabGrid(input.value));
    }
  }

  function syncVocabLevelButtons() {
    document.querySelectorAll("[data-vocab-level]").forEach(btn => {
      const active = btn.dataset.vocabLevel === vocabLevel;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function refreshVocabViews() {
    ensureVocabTopic();
    renderVocabTopicButtons();
    renderVocabPartButtons();
    renderVocabGrid(document.getElementById("search-input")?.value || "");
    updatePronounceCard();
    startQuiz();
    startTyping();
    updateVocabTotal();
    updateProgressBadge();
    updateLearnSubtitle();
  }

  function applyVocabLevel(nextLevel) {
    vocabLevel = nextLevel;
    saveVocabLevel();
    pronounceIndex = 0;
    vocabPart = "1";
    syncVocabLevelButtons();
    refreshVocabViews();
    saveVocabTopic();
  }

  function applyVocabTopic(nextTopic) {
    vocabTopic = nextTopic;
    vocabPart = nextTopic === "all" ? "all" : "1";
    pronounceIndex = 0;
    saveVocabTopic();
    refreshVocabViews();
  }

  function applyVocabPart(nextPart) {
    vocabPart = nextPart;
    pronounceIndex = 0;
    saveVocabTopic();
    refreshVocabViews();
  }

  const VOCAB_TOPIC_ICONS = {
    all: "📚",
    greetings: "👋",
    people: "👤",
    family: "👨‍👩‍👧",
    numbers: "🔢",
    time: "🕒",
    food: "🍜",
    home: "🏠",
    school: "🎓",
    work: "💼",
    shopping: "🛒",
    travel: "🚌",
    nature: "🌤️",
    health: "🩺",
    emotion: "❤️",
    hobby: "⚽",
    describe: "🎨",
    verbs: "🏃",
    function: "🔤",
    tourism: "🧳",
    tech: "💻",
    society: "🏛️",
    business: "📈",
    science: "🔬",
    culture: "🎭",
    abstract: "💭",
    other: "🗂️"
  };

  function topicIcon(topic) {
    return VOCAB_TOPIC_ICONS[topic] || "🗂️";
  }

  function renderVocabTopicButtons() {
    const bar = document.getElementById("vocab-topic-bar");
    if (!bar) return;
    const topics = availableTopics();
    const total = getLevelVocabulary().length;
    bar.innerHTML = [
      `<button class="vocab-topic-btn" data-vocab-topic="all" role="tab"><span class="vocab-topic-icon" aria-hidden="true">${topicIcon("all")}</span>Tất cả trong cấp · ${total} từ</button>`,
      ...topics.map(item =>
        `<button class="vocab-topic-btn" data-vocab-topic="${item.topic}" role="tab"><span class="vocab-topic-icon" aria-hidden="true">${topicIcon(item.topic)}</span>${VOCAB_TOPIC_LABELS[item.topic]} · ${item.learned}/${item.count}</button>`
      )
    ].join("");
    bar.querySelectorAll("[data-vocab-topic]").forEach(btn => {
      const active = btn.dataset.vocabTopic === vocabTopic;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.addEventListener("click", () => applyVocabTopic(btn.dataset.vocabTopic));
    });
  }

  function renderVocabPartButtons() {
    const bar = document.getElementById("vocab-part-bar");
    if (!bar) return;
    const partCount = getTopicPartCount();
    const show = TOPIC_SECTIONS.includes(document.querySelector(".section.active")?.id) && vocabTopic !== "all" && partCount > 1;
    bar.classList.toggle("hidden", !show);
    if (!show) {
      bar.innerHTML = "";
      return;
    }
    const buttons = [
      `<button class="vocab-part-btn" data-vocab-part="all" role="tab">Cả chủ đề · ${getTopicVocabulary().length} từ</button>`
    ];
    for (let i = 1; i <= partCount; i++) {
      const start = (i - 1) * TOPIC_PART_SIZE + 1;
      const end = Math.min(i * TOPIC_PART_SIZE, getTopicVocabulary().length);
      buttons.push(`<button class="vocab-part-btn" data-vocab-part="${i}" role="tab">Phần ${i} · ${start}–${end}</button>`);
    }
    bar.innerHTML = buttons.join("");
    bar.querySelectorAll("[data-vocab-part]").forEach(btn => {
      const active = btn.dataset.vocabPart === vocabPart;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.addEventListener("click", () => applyVocabPart(btn.dataset.vocabPart));
    });
  }

  function updateLearnSubtitle() {
    const topicLabel = vocabTopic === "all"
      ? `${topicIcon("all")} Tất cả trong cấp`
      : `${topicIcon(vocabTopic)} ${VOCAB_TOPIC_LABELS[vocabTopic]}`;
    const partLabel = vocabTopic !== "all" && vocabPart !== "all" && getTopicPartCount() > 1 ? ` · Phần ${vocabPart}` : "";
    const prefix = isEnglish() ? "CEFR-J A1–B2" : "HSK 3.0 cấp 1–6";
    setText("learn-subtitle", `${prefix} · ${topicLabel}${partLabel} · Bấm thẻ để nghe · Bấm ✓ khi đã nhớ`);
  }

  function renderVocabLevelButtons() {
    const bar = document.getElementById("vocab-level-bar");
    if (!bar) return;
    const source = getVocabSource();
    const countLevel = level => source.filter(word => word.level === level).length;
    const buttons = isEnglish()
      ? [
          { level: "1", label: `A1 · ${countLevel(1)} từ` },
          { level: "2", label: `A2 · ${countLevel(2)} từ` },
          { level: "3", label: `B1 · ${countLevel(3)} từ` },
          { level: "4", label: `B2 · ${countLevel(4)} từ` },
          { level: "all", label: `Tất cả · ${source.length} từ` }
        ]
      : [
          { level: "1", label: `HSK1 · ${countLevel(1)} từ` },
          { level: "2", label: `HSK2 · ${countLevel(2)} từ` },
          { level: "3", label: `HSK3 · ${countLevel(3)} từ` },
          { level: "4", label: `HSK4 · ${countLevel(4)} từ` },
          { level: "5", label: `HSK5 · ${countLevel(5)} từ` },
          { level: "6", label: `HSK6 · ${countLevel(6)} từ` },
          { level: "all", label: `Tất cả · ${source.length} từ` }
        ];
    bar.innerHTML = buttons
      .map(item => `<button class="vocab-level-btn" data-vocab-level="${item.level}" role="tab">${item.label}</button>`)
      .join("");
    bar.querySelectorAll("[data-vocab-level]").forEach(btn => {
      btn.addEventListener("click", () => applyVocabLevel(btn.dataset.vocabLevel));
    });
    syncVocabLevelButtons();
  }

  function setupVocabLevel() {
    vocabTopic = loadVocabTopic();
    vocabPart = loadVocabPart();
    ensureVocabTopic();
    renderVocabLevelButtons();
    renderVocabTopicButtons();
    renderVocabPartButtons();
  }

  // --- Sentence learning ---
  function getActiveCourse() {
    const courses = getSentenceCourses();
    const current = courses.find(course => course.courseId === sentenceSettings.courseId);
    if (current) return current;
    return courses[0];
  }

  function getCurrentSentenceIndex() {
    const activeCourse = getActiveCourse();
    const max = Math.max(activeCourse.sentences.length - 1, 0);
    const stored = Number(sentenceProgress[sentenceSettings.courseId] || 0);
    return Math.min(Math.max(stored, 0), max);
  }

  function setCurrentSentenceIndex(index) {
    const activeCourse = getActiveCourse();
    const max = Math.max(activeCourse.sentences.length - 1, 0);
    const safe = Math.min(Math.max(index, 0), max);
    sentenceProgress[sentenceSettings.courseId] = safe;
    saveSentenceProgress();
  }

  function getCurrentSentence() {
    const activeCourse = getActiveCourse();
    const idx = getCurrentSentenceIndex();
    return {
      ...activeCourse.sentences[idx],
      sentenceId: `${activeCourse.courseId}:${idx}`
    };
  }

  function renderSentenceCourseView() {
    const activeCourse = getActiveCourse();
    const sentence = getCurrentSentence();
    const index = getCurrentSentenceIndex();
    const isMastered = sentenceMastered.has(sentence.sentenceId);

    const select = document.getElementById("sentence-course-select");
    if (select) select.value = activeCourse.courseId;

    const indexEl = document.getElementById("sentence-index");
    const totalEl = document.getElementById("sentence-total");
    const hanziEl = document.getElementById("sentence-hanzi");
    const pinyinEl = document.getElementById("sentence-pinyin");
    const translationEl = document.getElementById("sentence-translation");
    const masteredBtn = document.getElementById("btn-sentence-mastered");
    const toggleMeaningBtn = document.getElementById("btn-sentence-toggle-meaning");

    if (indexEl) indexEl.textContent = index + 1;
    if (totalEl) totalEl.textContent = activeCourse.sentences.length;
    if (hanziEl) hanziEl.textContent = sentence.hanzi;
    if (pinyinEl) pinyinEl.textContent = sentence.pinyin;
    if (translationEl) {
      translationEl.textContent = sentence.translation;
      translationEl.classList.toggle("hidden", !sentenceShowMeaning);
    }
    if (toggleMeaningBtn) {
      toggleMeaningBtn.textContent = sentenceShowMeaning ? "Ẩn nghĩa" : "Hiện nghĩa";
    }
    if (masteredBtn) {
      masteredBtn.classList.toggle("learned", isMastered);
      masteredBtn.textContent = isMastered ? "✓ Đã nhớ câu này" : "✓ Đánh dấu đã nhớ";
    }
  }

  function setSentenceMode(mode) {
    sentenceSettings.mode = mode === "random" ? "random" : "course";
    saveSentenceSettings();

    const isCourse = sentenceSettings.mode === "course";
    document.querySelectorAll(".sentence-mode-btn").forEach(btn => {
      const active = btn.dataset.sentenceMode === sentenceSettings.mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.getElementById("sentence-course-view")?.classList.toggle("active", isCourse);
    document.getElementById("sentence-random-view")?.classList.toggle("active", !isCourse);
  }

  function getRandomSentences(count, excludeId) {
    const pool = getSentencePool().filter(item => item.sentenceId !== excludeId);
    return shuffle(pool).slice(0, count);
  }

  function startSentenceQuiz() {
    const pool = getSentencePool();
    const total = Math.min(10, pool.length);
    sentenceQuizState = {
      score: 0,
      current: 0,
      total,
      questions: shuffle(pool).slice(0, total)
    };

    document.getElementById("sentence-quiz-area")?.classList.remove("hidden");
    document.getElementById("sentence-quiz-result")?.classList.add("hidden");
    showSentenceQuizQuestion();
  }

  function showSentenceQuizQuestion() {
    const question = sentenceQuizState.questions[sentenceQuizState.current];
    const wrongOptions = getRandomSentences(3, question.sentenceId);
    const options = shuffle([question, ...wrongOptions]);

    document.getElementById("sentence-quiz-score").textContent = sentenceQuizState.score;
    document.getElementById("sentence-quiz-num").textContent = sentenceQuizState.current + 1;
    document.getElementById("sentence-quiz-hanzi").textContent = question.hanzi;
    document.getElementById("sentence-quiz-pinyin").textContent = question.pinyin;

    const feedback = document.getElementById("sentence-quiz-feedback");
    const nextBtn = document.getElementById("btn-sentence-quiz-next");
    feedback.classList.add("hidden");
    nextBtn.classList.add("hidden");

    const optionsEl = document.getElementById("sentence-quiz-options");
    optionsEl.innerHTML = options
      .map(
        opt => `
      <button class="quiz-option" data-sentence-id="${opt.sentenceId}" data-correct="${opt.sentenceId === question.sentenceId}">
        ${opt.translation}
      </button>
    `
      )
      .join("");

    optionsEl.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => handleSentenceQuizAnswer(btn, question));
    });
  }

  function handleSentenceQuizAnswer(btn, question) {
    const isCorrect = btn.dataset.correct === "true";
    const feedback = document.getElementById("sentence-quiz-feedback");
    const nextBtn = document.getElementById("btn-sentence-quiz-next");

    document.querySelectorAll("#sentence-quiz-options .quiz-option").forEach(optionBtn => {
      optionBtn.disabled = true;
      if (optionBtn.dataset.correct === "true") optionBtn.classList.add("correct");
      else if (optionBtn === btn && !isCorrect) optionBtn.classList.add("wrong");
    });

    if (isCorrect) {
      sentenceQuizState.score++;
      document.getElementById("sentence-quiz-score").textContent = sentenceQuizState.score;
      feedback.textContent = "✅ Chính xác! Câu này bạn nhớ tốt rồi.";
      feedback.className = "quiz-feedback correct";
    } else {
      feedback.textContent = `❌ Chưa đúng. Đáp án: ${question.translation}`;
      feedback.className = "quiz-feedback wrong";
    }

    feedback.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  }

  function showSentenceQuizResult() {
    document.getElementById("sentence-quiz-area")?.classList.add("hidden");
    document.getElementById("sentence-quiz-result")?.classList.remove("hidden");
    document.getElementById("sentence-final-score").textContent = sentenceQuizState.score;
    localStorage.setItem(storageKey(SENTENCE_LAST_SCORE_KEY, EN_SENTENCE_LAST_SCORE_KEY), String(sentenceQuizState.score));

    const message = document.getElementById("sentence-result-message");
    if (sentenceQuizState.score >= 9) message.textContent = isEnglish()
      ? "Xuất sắc! Bạn đã làm chủ phần lớn câu tiếng Anh."
      : "Xuất sắc! Bạn đã làm chủ phần lớn câu HSK1.";
    else if (sentenceQuizState.score >= 7) message.textContent = "Rất tốt! Tiếp tục luyện để đạt điểm tối đa.";
    else if (sentenceQuizState.score >= 5) message.textContent = "Khá ổn! Ôn thêm theo từng bài sẽ tiến bộ nhanh.";
    else message.textContent = "Không sao, luyện thêm vài lượt nữa là nhớ tốt hơn.";
  }

  function syncSentenceLevelButtons() {
    document.querySelectorAll("[data-sentence-level]").forEach(btn => {
      const active = btn.dataset.sentenceLevel === (sentenceSettings.level || "1");
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function applySentenceLevel(nextLevel) {
    sentenceSettings.level = ["1", "2", "3"].includes(nextLevel) ? nextLevel : "1";
    const courses = getSentenceCourses();
    if (!courses.some(course => course.courseId === sentenceSettings.courseId)) {
      sentenceSettings.courseId = courses[0]?.courseId || "";
    }
    sentenceShowMeaning = false;
    saveSentenceSettings();
    syncSentenceLevelButtons();
    refreshSentenceCourseSelect();
    renderSentenceCourseView();
    startSentenceQuiz();
  }

  function refreshSentenceCourseSelect() {
    const select = document.getElementById("sentence-course-select");
    if (!select) return;
    select.innerHTML = getSentenceCourses()
      .map(course => `<option value="${course.courseId}">${course.courseTitle}</option>`)
      .join("");
    syncSentenceLevelButtons();
  }

  function setupSentenceLearning() {
    const select = document.getElementById("sentence-course-select");
    if (!select) return;

    refreshSentenceCourseSelect();

    document.querySelectorAll("[data-sentence-level]").forEach(btn => {
      btn.addEventListener("click", () => applySentenceLevel(btn.dataset.sentenceLevel));
    });

    document.querySelectorAll(".sentence-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => setSentenceMode(btn.dataset.sentenceMode));
    });

    select.addEventListener("change", () => {
      sentenceSettings.courseId = select.value;
      if (typeof sentenceProgress[sentenceSettings.courseId] !== "number") {
        sentenceProgress[sentenceSettings.courseId] = 0;
      }
      sentenceShowMeaning = false;
      saveSentenceSettings();
      saveSentenceProgress();
      renderSentenceCourseView();
    });

    document.getElementById("btn-sentence-prev")?.addEventListener("click", () => {
      const course = getActiveCourse();
      const current = getCurrentSentenceIndex();
      const next = (current - 1 + course.sentences.length) % course.sentences.length;
      sentenceShowMeaning = false;
      setCurrentSentenceIndex(next);
      renderSentenceCourseView();
    });

    document.getElementById("btn-sentence-next")?.addEventListener("click", () => {
      const course = getActiveCourse();
      const current = getCurrentSentenceIndex();
      const next = (current + 1) % course.sentences.length;
      sentenceShowMeaning = false;
      setCurrentSentenceIndex(next);
      renderSentenceCourseView();
    });

    document.getElementById("btn-sentence-listen")?.addEventListener("click", e => {
      const current = getCurrentSentence();
      speak(current.hanzi, DEFAULT_SPEECH_RATE);
      flashAudioBtn(e.currentTarget);
    });

    document.getElementById("btn-sentence-toggle-meaning")?.addEventListener("click", () => {
      sentenceShowMeaning = !sentenceShowMeaning;
      renderSentenceCourseView();
    });

    document.getElementById("btn-sentence-mastered")?.addEventListener("click", () => {
      const current = getCurrentSentence();
      if (sentenceMastered.has(current.sentenceId)) sentenceMastered.delete(current.sentenceId);
      else sentenceMastered.add(current.sentenceId);
      saveSentenceMastered();
      renderSentenceCourseView();
    });

    document.getElementById("btn-sentence-quiz-listen")?.addEventListener("click", e => {
      if (!sentenceQuizState || !sentenceQuizState.questions[sentenceQuizState.current]) return;
      speak(sentenceQuizState.questions[sentenceQuizState.current].hanzi, DEFAULT_SPEECH_RATE);
      flashAudioBtn(e.currentTarget);
    });

    document.getElementById("btn-sentence-quiz-next")?.addEventListener("click", () => {
      sentenceQuizState.current++;
      if (sentenceQuizState.current >= sentenceQuizState.total) showSentenceQuizResult();
      else showSentenceQuizQuestion();
    });

    document.getElementById("btn-sentence-restart")?.addEventListener("click", startSentenceQuiz);

    if (!getSentenceCourses().some(course => course.courseId === sentenceSettings.courseId)) {
      sentenceSettings.courseId = getSentenceCourses()[0]?.courseId || "";
      saveSentenceSettings();
    }
    if (typeof sentenceProgress[sentenceSettings.courseId] !== "number") {
      sentenceProgress[sentenceSettings.courseId] = 0;
      saveSentenceProgress();
    }

    setSentenceMode(sentenceSettings.mode);
    renderSentenceCourseView();
    startSentenceQuiz();
  }

  // --- Pronunciation ---
  function updatePronounceCard() {
    const vocab = getActiveVocabulary();
    const word = vocab[pronounceIndex] || vocab[0];
    if (!word) return;
    document.getElementById("pronounce-index").textContent = pronounceIndex + 1;
    document.getElementById("pronounce-hanzi").textContent = word.hanzi;
    document.getElementById("pronounce-pinyin").textContent = word.pinyin;
    document.getElementById("pronounce-vietnamese").textContent = word.vietnamese;
  }

  function setupPronounce() {
    updatePronounceCard();

    document.getElementById("btn-listen")?.addEventListener("click", e => {
      speak(getActiveVocabulary()[pronounceIndex].hanzi, DEFAULT_SPEECH_RATE);
      flashAudioBtn(e.currentTarget);
    });

    document.getElementById("btn-slow")?.addEventListener("click", e => {
      speak(getActiveVocabulary()[pronounceIndex].hanzi, SLOW_SPEECH_RATE);
      flashAudioBtn(e.currentTarget);
    });

    document.getElementById("btn-prev")?.addEventListener("click", () => {
      pronounceIndex = (pronounceIndex - 1 + getActiveVocabulary().length) % getActiveVocabulary().length;
      updatePronounceCard();
    });

    document.getElementById("btn-next")?.addEventListener("click", () => {
      pronounceIndex = (pronounceIndex + 1) % getActiveVocabulary().length;
      updatePronounceCard();
    });
  }

  // --- Quiz ---
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getRandomWords(count, excludeWord) {
    const seen = new Set([excludeWord.vietnamese]);
    const pool = shuffle(getActiveVocabulary().filter(w => wordId(w) !== wordId(excludeWord)));
    const picked = [];
    for (const word of pool) {
      if (seen.has(word.vietnamese)) continue;
      seen.add(word.vietnamese);
      picked.push(word);
      if (picked.length >= count) break;
    }
    return picked;
  }

  function startQuiz() {
    const vocab = getActiveVocabulary();
    quizState = {
      score: 0,
      current: 0,
      total: Math.min(10, vocab.length),
      questions: shuffle(vocab).slice(0, 10)
    };

    document.getElementById("quiz-area").classList.remove("hidden");
    document.getElementById("quiz-result").classList.add("hidden");
    showQuizQuestion();
  }

  function showQuizQuestion() {
    const q = quizState.questions[quizState.current];
    const wrongOptions = getRandomWords(3, q);
    const options = shuffle([q, ...wrongOptions]);

    document.getElementById("quiz-score").textContent = quizState.score;
    document.getElementById("quiz-question-num").textContent = quizState.current + 1;
    document.getElementById("quiz-hanzi").textContent = q.hanzi;
    document.getElementById("quiz-pinyin").textContent = q.pinyin;

    const feedback = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("btn-quiz-next");
    feedback.classList.add("hidden");
    nextBtn.classList.add("hidden");

    const optionsEl = document.getElementById("quiz-options");
    optionsEl.innerHTML = options
      .map(
        opt => `
      <button class="quiz-option" data-hanzi="${opt.hanzi}" data-correct="${wordId(opt) === wordId(q)}">
        ${opt.vietnamese}
      </button>
    `
      )
      .join("");

    optionsEl.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => handleQuizAnswer(btn, q));
    });
  }

  function handleQuizAnswer(btn, correctWord) {
    const isCorrect = btn.dataset.correct === "true";
    const feedback = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("btn-quiz-next");

    document.querySelectorAll(".quiz-option").forEach(b => {
      b.disabled = true;
      if (b.dataset.correct === "true") b.classList.add("correct");
      else if (b === btn && !isCorrect) b.classList.add("wrong");
    });

    if (isCorrect) {
      quizState.score++;
      document.getElementById("quiz-score").textContent = quizState.score;
      feedback.textContent = isEnglish() ? "✅ Đúng rồi! Great!" : "✅ Đúng rồi! 太棒了!";
      feedback.className = "quiz-feedback correct";
    } else {
      feedback.textContent = `❌ Sai rồi. Đáp án: ${correctWord.vietnamese}`;
      feedback.className = "quiz-feedback wrong";
    }

    feedback.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  }

  function setupQuiz() {
    document.getElementById("btn-quiz-listen")?.addEventListener("click", () => {
      if (quizState && quizState.questions[quizState.current]) {
        speak(quizState.questions[quizState.current].hanzi);
      }
    });

    document.getElementById("btn-quiz-next")?.addEventListener("click", () => {
      quizState.current++;
      if (quizState.current >= quizState.total) showQuizResult();
      else showQuizQuestion();
    });

    document.getElementById("btn-restart-quiz")?.addEventListener("click", startQuiz);
    startQuiz();
  }

  function showQuizResult() {
    document.getElementById("quiz-area").classList.add("hidden");
    document.getElementById("quiz-result").classList.remove("hidden");
    document.getElementById("final-score").textContent = quizState.score;

    const msg = document.getElementById("result-message");
    if (quizState.score >= 9) msg.textContent = "Xuất sắc! Bạn học rất giỏi! 🌟";
    else if (quizState.score >= 7) msg.textContent = "Tốt lắm! Tiếp tục luyện tập nhé! 💪";
    else if (quizState.score >= 5) msg.textContent = "Khá ổn! Hãy ôn thêm một chút nhé 📚";
    else msg.textContent = "Đừng nản! Học từng chút một là được 🌱";
  }

  // --- Typing practice ---
  function normalizeHanzi(str) {
    return str
      .normalize("NFKC")
      .replace(/[\s\u3000，。！？、,.!?~～]/g, "");
  }

  function normalizePinyin(str) {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ü/gi, "v")
      .toLowerCase()
      .replace(/[^a-z]/g, "");
  }

  function getTypingAnswers(word) {
    // Words sharing the same Vietnamese meaning are all accepted
    return getActiveVocabulary().filter(w => w.vietnamese === word.vietnamese);
  }

  function isTypingCorrect(input, word) {
    if (isEnglish()) {
      const typed = input.trim().toLowerCase().replace(/\s+/g, " ");
      if (!typed) return false;
      return getTypingAnswers(word).some(w => w.hanzi.toLowerCase() === typed);
    }
    const hanzi = normalizeHanzi(input);
    const pinyin = normalizePinyin(input);
    if (!hanzi) return false;
    return getTypingAnswers(word).some(w =>
      normalizeHanzi(w.hanzi) === hanzi ||
      (pinyin && normalizePinyin(w.pinyin) === pinyin)
    );
  }

  function startTyping() {
    typingState = {
      score: 0,
      current: 0,
      total: Math.min(10, getActiveVocabulary().length),
      answered: false,
      questions: shuffle(getActiveVocabulary()).slice(0, 10)
    };
    document.getElementById("typing-area").classList.remove("hidden");
    document.getElementById("typing-result").classList.add("hidden");
    showTypingQuestion();
  }

  function showTypingQuestion() {
    const q = typingState.questions[typingState.current];
    typingState.answered = false;

    document.getElementById("typing-score").textContent = typingState.score;
    document.getElementById("typing-num").textContent = typingState.current + 1;
    document.getElementById("typing-question").textContent = q.vietnamese;

    const input = document.getElementById("typing-input");
    input.value = "";
    input.disabled = false;
    input.classList.remove("correct", "wrong");
    document.getElementById("btn-typing-check").disabled = false;
    document.getElementById("btn-typing-hint").disabled = false;
    document.getElementById("btn-typing-skip").disabled = false;
    document.getElementById("typing-hint").classList.add("hidden");
    document.getElementById("typing-feedback").classList.add("hidden");
    document.getElementById("btn-typing-next").classList.add("hidden");
    input.focus();
  }

  function finishTypingQuestion(correct, skipped) {
    const q = typingState.questions[typingState.current];
    typingState.answered = true;

    const input = document.getElementById("typing-input");
    input.disabled = true;
    input.classList.add(correct ? "correct" : "wrong");
    document.getElementById("btn-typing-check").disabled = true;
    document.getElementById("btn-typing-hint").disabled = true;
    document.getElementById("btn-typing-skip").disabled = true;

    const feedback = document.getElementById("typing-feedback");
    const answers = getTypingAnswers(q)
      .map(w => (w.pinyin ? `${w.hanzi} (${w.pinyin})` : w.hanzi))
      .join(" / ");
    if (correct) {
      typingState.score++;
      document.getElementById("typing-score").textContent = typingState.score;
      feedback.className = "quiz-feedback correct";
      feedback.textContent = `✓ Chính xác! ${answers}`;
    } else {
      feedback.className = "quiz-feedback wrong";
      feedback.textContent = `${skipped ? "Đáp án" : "✗ Chưa đúng. Đáp án"}: ${answers}`;
    }
    speak(q.hanzi);
    document.getElementById("btn-typing-next").classList.remove("hidden");
    document.getElementById("btn-typing-next").focus();
  }

  function showTypingResult() {
    document.getElementById("typing-area").classList.add("hidden");
    document.getElementById("typing-result").classList.remove("hidden");
    document.getElementById("typing-final-score").textContent = typingState.score;

    const msg = document.getElementById("typing-result-message");
    if (typingState.score >= 9) msg.textContent = "Xuất sắc! Bạn gõ rất giỏi! 🌟";
    else if (typingState.score >= 7) msg.textContent = "Tốt lắm! Tiếp tục luyện tập nhé! 💪";
    else if (typingState.score >= 5) msg.textContent = "Khá ổn! Hãy ôn thêm một chút nhé 📚";
    else msg.textContent = "Đừng nản! Học từng chút một là được 🌱";
  }

  function goNextTyping() {
    typingState.current++;
    if (typingState.current >= typingState.total) showTypingResult();
    else showTypingQuestion();
  }

  function setupTyping() {
    document.getElementById("typing-form")?.addEventListener("submit", e => {
      e.preventDefault();
      if (!typingState || typingState.answered) return;
      const value = document.getElementById("typing-input").value;
      if (!value.trim()) return;
      finishTypingQuestion(isTypingCorrect(value, typingState.questions[typingState.current]), false);
    });

    document.getElementById("btn-typing-hint")?.addEventListener("click", () => {
      if (!typingState || typingState.answered) return;
      const q = typingState.questions[typingState.current];
      const hint = document.getElementById("typing-hint");
      hint.textContent = isEnglish()
        ? (q.pinyin ? `Phiên âm: ${q.pinyin}` : `Gợi ý: ${q.hanzi.slice(0, 1)}...`)
        : `Pinyin: ${q.pinyin}`;
      hint.classList.remove("hidden");
      document.getElementById("typing-input").focus();
    });

    document.getElementById("btn-typing-skip")?.addEventListener("click", () => {
      if (!typingState || typingState.answered) return;
      finishTypingQuestion(false, true);
    });

    document.getElementById("btn-typing-next")?.addEventListener("click", goNextTyping);
    document.getElementById("btn-typing-restart")?.addEventListener("click", startTyping);
    startTyping();
  }

  // --- Init ---
  function updateVocabTotal() {
    const total = getActiveVocabulary().length;
    const vocabTotal = document.getElementById("vocab-total");
    const pronounceTotal = document.getElementById("pronounce-total");
    if (vocabTotal) vocabTotal.textContent = total;
    if (pronounceTotal) pronounceTotal.textContent = total;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function updateLanguageCopy() {
    const english = isEnglish();
    document.body.classList.toggle("lang-en", english);
    document.body.classList.toggle("lang-zh", !english);
    document.documentElement.lang = "vi";

    setText("page-title", english ? "Học Tiếng Anh A1–B2 ❤️" : "Học Tiếng Trung HSK 3.0 ❤️");
    setText("logo-icon", english ? "En" : "中");
    setText("logo-title", english ? "Học Tiếng Anh" : "Học Tiếng Trung");
    setText("logo-subtitle", english ? "CEFR · A1–B2" : "HSK 3.0 · Cấp 1–6");
    setText("welcome-title", english ? "Hello! Xin chào!" : "Xin chào! 你好!");
    setText(
      "welcome-text",
      english
        ? "Đây là trang web nhỏ dành riêng cho bạn — giúp bạn học tiếng Anh A1–B2 một cách vui vẻ và dễ hiểu."
        : "Đây là trang web nhỏ dành riêng cho bạn — giúp bạn học tiếng Trung HSK 3.0 cấp 1–6 một cách vui vẻ và dễ hiểu."
    );
    setText("feature-vocab-count", english ? `${EN_VOCABULARY.length} từ` : `${HSK_VOCABULARY.length} từ`);
    setText("feature-vocab-level", english ? "CEFR A1–B2" : "HSK 3.0 cấp 1–6");
    setText("nav-sentence", english ? "📝 Câu tiếng Anh" : "📝 Học câu");
    setText("home-sentence-btn", english ? "Học câu tiếng Anh →" : "Học câu →");
    setText(
      "learn-subtitle",
      english
        ? "CEFR-J A1–B2 · Học theo chủ đề · Bấm thẻ để nghe · Bấm ✓ khi đã nhớ"
        : "HSK 3.0 cấp 1–6 · Học theo chủ đề · Bấm thẻ để nghe · Bấm ✓ khi đã nhớ"
    );
    setText("sentence-title", english ? "📝 Học câu tiếng Anh" : "📝 Học câu tiếng Trung");
    setText(
      "sentence-subtitle",
      english
        ? "A1–A2 · Học theo từng bài hoặc luyện ngẫu nhiên từ toàn bộ câu"
        : "HSK1–HSK3 · Học theo từng bài hoặc luyện ngẫu nhiên từ toàn bộ câu"
    );
    setText(
      "pronounce-tip",
      english
        ? "💡 Mẹo: Nghe kỹ trọng âm và âm cuối — tiếng Anh khác tiếng Việt ở nhiều phụ âm"
        : "💡 Mẹo: Nghe kỹ thanh điệu (tone) — tiếng Trung có 4 thanh + thanh nhẹ"
    );
    setText(
      "quiz-subtitle",
      english ? "Chọn nghĩa tiếng Việt đúng của từ tiếng Anh" : "Chọn nghĩa tiếng Việt đúng của từ tiếng Trung"
    );
    setText("typing-title", english ? "⌨️ Luyện gõ từ tiếng Anh" : "⌨️ Luyện gõ chữ Hán");
    setText(
      "typing-subtitle",
      english
        ? "Xem nghĩa tiếng Việt → gõ từ tiếng Anh → kiểm tra"
        : "Xem nghĩa tiếng Việt → gõ chữ Hán (hoặc pinyin) → kiểm tra"
    );
    setText("typing-label", english ? "Gõ từ tiếng Anh có nghĩa:" : "Gõ từ tiếng Trung có nghĩa:");
    setText("btn-typing-hint", english ? "💡 Gợi ý phiên âm" : "💡 Gợi ý pinyin");

    const search = document.getElementById("search-input");
    if (search) {
      search.placeholder = english
        ? "Tìm từ (tiếng Việt, tiếng Anh, phiên âm)..."
        : "Tìm từ (tiếng Việt, pinyin, chữ Hán)...";
    }
    const typingInput = document.getElementById("typing-input");
    if (typingInput) {
      typingInput.lang = english ? "en" : "zh-CN";
      typingInput.placeholder = english ? "Gõ từ tiếng Anh..." : "Gõ chữ Hán hoặc pinyin...";
    }

    document.getElementById("nav-pinyin")?.classList.toggle("hidden-lang", english);
    document.getElementById("feature-pinyin")?.classList.toggle("hidden-lang", english);
    document.getElementById("home-pinyin-btn")?.classList.toggle("hidden-lang", english);
    document.getElementById("nav-grammar")?.classList.toggle("hidden-lang", !english);
    document.getElementById("feature-grammar")?.classList.toggle("hidden-lang", !english);
    document.getElementById("home-grammar-btn")?.classList.toggle("hidden-lang", !english);

    document.querySelectorAll("[data-study-lang]").forEach(btn => {
      const active = btn.dataset.studyLang === studyLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function applyStudyLang(nextLang) {
    studyLang = nextLang === "en" ? "en" : "zh";
    saveStudyLang();
    vocabLevel = loadVocabLevel();
    vocabTopic = loadVocabTopic();
    vocabPart = loadVocabPart();
    learnedWords = loadLearned();
    sentenceMastered = loadSentenceMastered();
    sentenceProgress = loadSentenceProgress();
    sentenceSettings = loadSentenceSettings();
    sentenceShowMeaning = false;
    pronounceIndex = 0;

    updateLanguageCopy();
    renderVocabLevelButtons();
    refreshVocabViews();
    if (!sentenceSettings.level) sentenceSettings.level = "1";
    refreshSentenceCourseSelect();
    if (!getSentenceCourses().some(course => course.courseId === sentenceSettings.courseId)) {
      sentenceSettings.courseId = getSentenceCourses()[0]?.courseId || "";
      saveSentenceSettings();
    }
    setSentenceMode(sentenceSettings.mode);
    renderSentenceCourseView();
    startSentenceQuiz();
    updatePronounceCard();
    startQuiz();
    startTyping();
    updateVocabTotal();
    updateProgressBadge();

    const activeSection = document.querySelector(".section.active")?.id;
    document.getElementById("sentence-level-bar")?.classList.toggle("hidden", activeSection !== "sentence" || isEnglish());
    if (isEnglish() && activeSection === "pinyin") showSection("home");
    if (!isEnglish() && activeSection === "grammar") showSection("home");
  }

  function setupStudyLang() {
    document.querySelectorAll("[data-study-lang]").forEach(btn => {
      btn.addEventListener("click", () => applyStudyLang(btn.dataset.studyLang));
    });
  }

  function init() {
    initSpeech();
    setupStudyLang();
    setupNavigation();
    setupVocabLevel();
    updateLanguageCopy();
    refreshVocabViews();
    setupSearch();
    setupPinyin();
    setupGrammar();
    setupSentenceLearning();
    setupPronounce();
    setupQuiz();
    setupTyping();
    updateProgressBadge();
    updateVocabTotal();
    if (window.HSK1Surprise) window.HSK1Surprise.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
