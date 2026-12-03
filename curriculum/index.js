/* curriculum/index.js — loader + shared helpers */
window.curriculum = window.curriculum || [];

window.registerMonth = function (month) {
  window.curriculum.push(month);
  window.curriculum.sort((a, b) => a.month - b.month);
};

function getAllLessons() {
  const out = [];
  window.curriculum.forEach((m) =>
    m.weeks.forEach((w) =>
      w.days.forEach((d) =>
        out.push({
          ...d,
          month: m.month,
          monthTitle: m.title,
          weekNumber: w.weekNumber,
          weekTitle: w.title
        })
      )
    )
  );
  return out;
}

function getLessonByIndex(i) { return getAllLessons()[i] || null; }
function totalLessonCount() { return getAllLessons().length; }