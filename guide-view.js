"use strict";

/** Render the beginner guide: vocabulary, line-by-line reading, expected output and setup page. */
const CHILD_GUIDE = [...window.CHILD_GUIDE_BASICS, ...window.CHILD_GUIDE_ADVANCED];

/**
 * Keep the typing drill short as examples grow in the later missions.
 */
function typingLineCount(missionId, totalLines) {
  // Stage 1 starts from zero, so complete worked examples teach more than hidden lines.
  if (missionId <= 12) return totalLines;
  return Math.max(1, Math.min(3, totalLines - 1));
}

/** Select the initial lines for typing practice without changing the worked example. */
function drillCodeLines(lesson) {
  const codeLines = lesson.example.split("\n").filter((line) => line.trim());
  return codeLines.slice(0, typingLineCount(lesson.id, codeLines.length));
}

/** Render new words as a friendly list of term and meaning. */
function wordsMarkup(words) {
  return '<dl class="word-list">' + words.map(([word, meaning]) =>
    "<div><dt>" + inlineMarkup(word) + "</dt><dd>" + inlineMarkup(meaning) + "</dd></div>").join("") + "</dl>";
}

/** Show the runnable program, what each line does, and the expected result. */
function codeWalkMarkup(lesson) {
  const guide = CHILD_GUIDE[lesson.id - 1];
  const codeLines = lesson.example.split("\n").filter((line) => line.trim());
  let markup = '<pre class="source-code" tabindex="0"><code>' + escapeHtml(lesson.example) +
    '</code></pre><ol class="line-walk">';
  for (let index = 0; index < codeLines.length; index += 1) {
    markup += '<li><code tabindex="0">' + escapeHtml(codeLines[index]) + "</code><p>" +
      inlineMarkup(guide.lines[index]) + "</p></li>";
  }
  markup += "</ol>";
  if (guide.output) {
    markup += "<h3>🖥️ " + escapeHtml(CHILD_UI.guide.output) +
      '</h3><pre class="screen-output" tabindex="0"><code>' + escapeHtml(guide.output) + "</code></pre>";
  }
  if (guide.note) markup += '<p class="output-note">' + inlineMarkup(guide.note) + "</p>";
  return markup;
}

/** Remind the child of the write, save, run and look routine for every challenge. */
function howToMarkup() {
  return '<details class="how-to"><summary>' + escapeHtml(CHILD_UI.guide.howToTitle) + '</summary><ol>' +
    CHILD_UI.guide.steps.map((step) => '<li>' + inlineMarkup(step) + '</li>').join('') +
    '</ol><p>' + escapeHtml(CHILD_UI.guide.setupPrompt) + ' <a href="#preparar">' +
    escapeHtml(CHILD_UI.guide.setupDestination) + '</a>.</p></details>';
}

/** Render the preparation guide for children who have never used the computer to program. */
function setupPageMarkup() {
  const setup = window.CHILD_SETUP;
  let markup = '<article class="lesson-page"><a class="back-home" href="#inicio">← ' + escapeHtml(CHILD_UI.guide.map) + '</a>' +
    '<header class="lesson-heading"><span class="lesson-emoji" aria-hidden="true">🧰</span><div>' +
    '<p class="eyebrow">' + escapeHtml(CHILD_UI.guide.beforeFirstMission) + '</p><h1 tabindex="-1">' + escapeHtml(setup.title) +
    '</h1></div></header><p class="story">' + inlineMarkup(setup.intro) + "</p>";
  for (const section of setup.sections) {
    markup += '<section class="idea-card setup-card"><h2>' + section.emoji + " " + escapeHtml(section.title) +
      "</h2><p>" + inlineMarkup(section.text) + "</p><ol>" +
      section.items.map((item) => "<li>" + inlineMarkup(item) + "</li>").join("") + "</ol></section>";
  }
  return markup + '<aside class="grownup-note">' + inlineMarkup(setup.grownups) + "</aside>" +
    '<section class="finish-card"><h2>🚀 ' + escapeHtml(CHILD_UI.guide.readyTitle) + '</h2><p>' +
    escapeHtml(CHILD_UI.guide.readyBody) + '</p><a class="button button-main" href="#mision-1">' +
    escapeHtml(CHILD_UI.guide.firstMission) + ' →</a></section></article>';
}
