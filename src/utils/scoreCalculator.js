export const scoreCalculator = (questions, answers) => {
  const correct = questions.filter((q) => answers[q.id] === q.correct).length;
  return {
    correct,
    total: questions.length,
    percentage: Math.round((correct / questions.length) * 100),
  };
};
