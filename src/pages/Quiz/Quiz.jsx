import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { quizService } from "../../firebase/quizService";
import Loader from "../../components/Loader/Loader";
import ProgressBar from "../../components/ProgressBar/ProgressBar";
import Button from "../../components/Button/Button";
import styles from "./Quiz.module.css";
export default function Quiz() {
  const { id } = useParams(),
    nav = useNavigate();
  const [quiz, setQuiz] = useState(),
    [index, setIndex] = useState(0),
    [answers, setAnswers] = useState(() =>
      JSON.parse(sessionStorage.getItem(`quiz-${id}`) || "{}"),
    ),
    [saving, setSaving] = useState(false);
  useEffect(() => {
    quizService.get(id).then(setQuiz);
  }, [id]);
  useEffect(
    () => sessionStorage.setItem(`quiz-${id}`, JSON.stringify(answers)),
    [answers, id],
  );
  if (!quiz) return <Loader />;
  if (quiz.status !== "published")
    return (
      <section className="container section">
        <h1>This quiz isn't live yet.</h1>
        <Link to="/">Back home</Link>
      </section>
    );
  const question = quiz.questions[index];
  const choose = (i) => setAnswers((a) => ({ ...a, [question.id]: i }));
  const finish = async () => {
    setSaving(true);
    try {
      const attempt = await quizService.saveResult({ quizId: id, answers });
      sessionStorage.removeItem(`quiz-${id}`);
      nav(`/result/${id}/${attempt.id}`);
    } catch {
      toast.error("We could not save this result. Please try again.");
      setSaving(false);
    }
  };
  return (
    <section className={`container section ${styles.page}`}>
      <div className={styles.meta}>
        <span>
          Question {index + 1} of {quiz.questions.length}
        </span>
        <span>{quiz.title}</span>
      </div>
      <ProgressBar value={((index + 1) / quiz.questions.length) * 100} />
      <AnimatePresence mode="wait">
        <motion.article
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className={`glass ${styles.card}`}
        >
          <p className="eyebrow">Take your best guess</p>
          <h1>{question.text}</h1>
          <div className={styles.options}>
            {question.options.map((option, i) => (
              <button
                key={i}
                onClick={() => choose(i)}
                className={answers[question.id] === i ? styles.chosen : ""}
              >
                <b>{String.fromCharCode(65 + i)}</b>
                {option}
              </button>
            ))}
          </div>
        </motion.article>
      </AnimatePresence>
      <div className={styles.nav}>
        <Button
          variant="secondary"
          disabled={!index || saving}
          onClick={() => setIndex((i) => i - 1)}
        >
          <FiArrowLeft /> Previous
        </Button>
        <button
          className={styles.skip}
          disabled={saving}
          onClick={() =>
            index < quiz.questions.length - 1
              ? setIndex((i) => i + 1)
              : finish()
          }
        >
          Skip
        </button>
        <Button
          disabled={saving}
          onClick={() => {
            if (answers[question.id] === undefined)
              return toast("Choose an answer or skip it");
            index === quiz.questions.length - 1
              ? finish()
              : setIndex((i) => i + 1);
          }}
        >
          {saving
            ? "Saving…"
            : index === quiz.questions.length - 1
              ? "See results"
              : "Next"}{" "}
          <FiArrowRight />
        </Button>
      </div>
    </section>
  );
}
