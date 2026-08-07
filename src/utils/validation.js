export function validateQuiz(q) {
  if (!q.title.trim()) return "Give your quiz a title.";
  if (!q.questions.length) return "Add at least one question.";
  for (const [i, x] of q.questions.entries()) {
    if (!x.text.trim() || x.options.some((o) => !o.trim()))
      return `Complete question ${i + 1}.`;
  }
  return null;
}
