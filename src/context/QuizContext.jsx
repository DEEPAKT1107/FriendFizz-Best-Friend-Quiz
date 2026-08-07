import { createContext, useCallback, useEffect, useState } from "react";
import { quizService } from "../firebase/quizService";
export const QuizContext = createContext();
export function QuizProvider({ children }) {
  const [quizzes, setQuizzes] = useState([]),
    [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setQuizzes(await quizService.list());
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    refresh();
  }, [refresh]);
  const save = async (q) => {
    const saved = await quizService.save(q);
    await refresh();
    return saved;
  };
  const remove = async (id) => {
    await quizService.remove(id);
    setQuizzes((q) => q.filter((x) => x.id !== id));
  };
  return (
    <QuizContext.Provider value={{ quizzes, loading, refresh, save, remove }}>
      {children}
    </QuizContext.Provider>
  );
}
