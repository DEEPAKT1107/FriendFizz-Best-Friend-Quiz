export const quizCode = () =>
  Math.random().toString(36).slice(2, 8).toUpperCase();
export const formatDate = (t) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(t);
