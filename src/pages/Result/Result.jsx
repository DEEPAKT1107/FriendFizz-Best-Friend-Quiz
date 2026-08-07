import { Link, useParams } from "react-router-dom";
import Confetti from "react-confetti";
import { quizService } from "../../firebase/quizService";
import { useEffect, useState } from "react";
import { scoreCalculator } from "../../utils/scoreCalculator";
import ResultCard from "../../components/ResultCard/ResultCard";
import ShareButtons from "../../components/ShareButtons/ShareButtons";
import Button from "../../components/Button/Button";
import Loader from "../../components/Loader/Loader";
import styles from "./Result.module.css";
export default function Result() {
  const { id, attemptId } = useParams(),
    [quiz, setQuiz] = useState(),
    [attempt, setAttempt] = useState(),
    [size, setSize] = useState({ width: innerWidth, height: innerHeight });
  useEffect(() => {
    Promise.all([
      quizService.get(id),
      attemptId
        ? quizService.getResult(attemptId)
        : Promise.resolve({
            answers: JSON.parse(sessionStorage.getItem(`result-${id}`) || "{}"),
          }),
    ]).then(([loadedQuiz, loadedAttempt]) => {
      setQuiz(loadedQuiz);
      setAttempt(loadedAttempt);
    });
    const resize = () => setSize({ width: innerWidth, height: innerHeight });
    addEventListener("resize", resize);
    return () => removeEventListener("resize", resize);
  }, [id, attemptId]);
  if (!quiz || !attempt) return <Loader />;
  const result = scoreCalculator(quiz.questions, attempt.answers);
  return (
    <section className={`container section ${styles.page}`}>
      {result.percentage >= 70 && (
        <Confetti width={size.width} height={size.height} recycle={false} />
      )}
      <p className="eyebrow">The verdict is in</p>
      <h1 className="title">
        {result.percentage >= 80
          ? "Certified bestie!"
          : result.percentage >= 50
            ? "Pretty solid, honestly."
            : "Time for a catch-up!"}
      </h1>
      <p className="subtitle">
        You got {result.correct} out of {result.total} questions right.
      </p>
      <ResultCard score={result.percentage} />
      <ShareButtons />
      <div className={styles.answers}>
        {quiz.questions.map((q, i) => (
          <article
            key={q.id}
            className={
              attempt.answers[q.id] === q.correct ? styles.right : styles.wrong
            }
          >
            <b>{i + 1}</b>
            <div>
              <strong>{q.text}</strong>
              <span>
                Your answer:{" "}
                {attempt.answers[q.id] === undefined
                  ? "Skipped"
                  : q.options[attempt.answers[q.id]]}{" "}
                · Correct: {q.options[q.correct]}
              </span>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.actions}>
        <Link to={`/quiz/${id}`}>
          <Button variant="secondary">Try again</Button>
        </Link>
        <Link to="/dashboard">
          <Button>Dashboard</Button>
        </Link>
      </div>
    </section>
  );
}
