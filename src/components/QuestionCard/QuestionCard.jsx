import { FiTrash2 } from "react-icons/fi";
import Input from "../Input/Input";
import Button from "../Button/Button";
import styles from "./QuestionCard.module.css";
export default function QuestionCard({ question, index, onChange, onDelete }) {
  const edit = (key, value) => onChange({ ...question, [key]: value });
  const opt = (i, value) =>
    edit(
      "options",
      question.options.map((o, n) => (n === i ? value : o)),
    );
  return (
    <article className={`glass ${styles.card}`}>
      <div className={styles.top}>
        <b>Question {index + 1}</b>
        <button onClick={onDelete} aria-label="Delete question">
          <FiTrash2 />
        </button>
      </div>
      <Input
        label="Ask something only a real friend knows"
        value={question.text}
        onChange={(e) => edit("text", e.target.value)}
        placeholder="e.g. What is my go-to karaoke song?"
      />
      <div className={styles.options}>
        {question.options.map((o, i) => (
          <label
            key={i}
            className={question.correct === i ? styles.selected : ""}
          >
            <input
              type="radio"
              name={`correct-${question.id}`}
              checked={question.correct === i}
              onChange={() => edit("correct", i)}
            />
            <input
              value={o}
              onChange={(e) => opt(i, e.target.value)}
              placeholder={`Option ${i + 1}`}
            />
          </label>
        ))}
      </div>
      <small>Select the radio circle next to the correct answer.</small>
    </article>
  );
}
