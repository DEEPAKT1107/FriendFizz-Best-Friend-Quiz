import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FiPlus, FiSave, FiSend } from "react-icons/fi";
import { useQuiz } from "../../hooks/useQuiz";
import { quizCode } from "../../utils/helpers";
import { validateQuiz } from "../../utils/validation";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import QuestionCard from "../../components/QuestionCard/QuestionCard";
import styles from "./CreateQuiz.module.css";
const blank = () => ({
  id: crypto.randomUUID(),
  text: "",
  options: ["", "", "", ""],
  correct: 0,
});
const empty = () => ({
  title: "",
  description: "",
  questions: [blank()],
  status: "draft",
});
export default function CreateQuiz() {
  const { id } = useParams(),
    nav = useNavigate(),
    { quizzes, save } = useQuiz();
  const [quiz, setQuiz] = useState(empty);
  useEffect(() => {
    const found = quizzes.find((q) => q.id === id);
    if (found) setQuiz(found);
  }, [id, quizzes]);
  const update = (i, q) =>
    setQuiz((x) => ({
      ...x,
      questions: x.questions.map((v, n) => (n === i ? q : v)),
    }));
  const persist = async (status) => {
    const data = { ...quiz, status, code: quiz.code || quizCode() };
    const error = validateQuiz(data);
    if (status === "published" && error) return toast.error(error);
    try {
      const saved = await save(data);
      toast.success(status === "published" ? "Quiz published!" : "Draft saved");
      nav(`/dashboard`);
      return saved;
    } catch {
      toast.error("Could not save your quiz.");
    }
  };
  return (
    <section className={`container section ${styles.page}`}>
      <div className={styles.heading}>
        <div>
          <p className="eyebrow">{id ? "Edit quiz" : "Create a quiz"}</p>
          <h1 className="title">Put friendship to the test.</h1>
        </div>
        <Link to="/dashboard">Back to dashboard</Link>
      </div>
      <div className={styles.layout}>
        <div className={styles.form}>
          <div className="glass">
            <Input
              label="Quiz title"
              value={quiz.title}
              onChange={(e) =>
                setQuiz((q) => ({ ...q, title: e.target.value }))
              }
              placeholder="How well do you know Deepak?"
            />
            <label className={styles.textarea}>
              A little intro (optional)
              <textarea
                value={quiz.description}
                onChange={(e) =>
                  setQuiz((q) => ({ ...q, description: e.target.value }))
                }
                placeholder="No pressure. Just vibes."
              />
            </label>
          </div>
          {quiz.questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              question={q}
              index={i}
              onChange={(x) => update(i, x)}
              onDelete={() =>
                setQuiz((x) => ({
                  ...x,
                  questions: x.questions.filter((_, n) => n !== i),
                }))
              }
            />
          ))}
          <Button
            variant="secondary"
            onClick={() =>
              setQuiz((q) => ({ ...q, questions: [...q.questions, blank()] }))
            }
          >
            <FiPlus /> Add another question
          </Button>
        </div>
        <aside className={`glass ${styles.sidebar}`}>
          <h3>Ready when you are</h3>
          <p>Your quiz is kept safely as a draft until you publish it.</p>
          <Button onClick={() => persist("draft")} variant="secondary">
            <FiSave /> Save draft
          </Button>
          <Button onClick={() => persist("published")}>
            <FiSend /> Publish quiz
          </Button>
        </aside>
      </div>
    </section>
  );
}
