import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FiCheckCircle,
  FiCopy,
  FiEdit2,
  FiPlus,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { useQuiz } from "../../hooks/useQuiz";
import { formatDate } from "../../utils/helpers";
import Button from "../../components/Button/Button";
import Card from "../../components/Card/Card";
import Loader from "../../components/Loader/Loader";
import Modal from "../../components/Modal/Modal";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { quizzes, loading, remove } = useQuiz(),
    [search, setSearch] = useState(""),
    [sort, setSort] = useState("new"),
    [pendingDelete, setPendingDelete] = useState(null),
    [deleting, setDeleting] = useState(false),
    [deletedTitle, setDeletedTitle] = useState("");
  const list = useMemo(
    () =>
      quizzes
        .filter((q) => q.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) =>
          sort === "new"
            ? b.updatedAt - a.updatedAt
            : a.title.localeCompare(b.title),
        ),
    [quizzes, search, sort],
  );
  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      const title = pendingDelete.title || "Untitled quiz";
      await remove(pendingDelete.id);
      setPendingDelete(null);
      setDeletedTitle(title);
      setTimeout(() => setDeletedTitle(""), 4500);
    } catch {
      toast.error("Could not delete this quiz. Please try again.");
    } finally {
      setDeleting(false);
    }
  };
  const copy = async (id) => {
    await navigator.clipboard.writeText(`${location.origin}/quiz/${id}`);
    toast.success("Quiz link copied!");
  };
  if (loading) return <Loader />;
  return (
    <section className="container section">
      <div className={styles.head}>
        <div>
          <p className="eyebrow">Your studio</p>
          <h1 className="title">Quiz dashboard</h1>
        </div>
        <Link to="/create">
          <Button>
            <FiPlus /> New quiz
          </Button>
        </Link>
      </div>
      <div className={styles.stats}>
        <Card>
          <b>{quizzes.length}</b>
          <span>Quizzes made</span>
        </Card>
        <Card>
          <b>{quizzes.filter((q) => q.status === "published").length}</b>
          <span>Published</span>
        </Card>
        <Card>
          <b>{quizzes.reduce((n, q) => n + q.questions.length, 0)}</b>
          <span>Questions asked</span>
        </Card>
      </div>
      <div className={styles.tools}>
        <label>
          <FiSearch />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your quizzes"
          />
        </label>
        <select
          aria-label="Sort quizzes"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="new">Recently updated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
      {deletedTitle && (
        <p className={styles.notice} role="status">
          <FiCheckCircle /> “{deletedTitle}” was deleted.
        </p>
      )}
      {!list.length ? (
        <Card className={styles.empty}>
          <h2>No quizzes here yet.</h2>
          <p>
            Start with a few questions that make your friends say “of course!”
          </p>
          <Link to="/create">
            <Button>Create my first quiz</Button>
          </Link>
        </Card>
      ) : (
        <div className={styles.list}>
          {list.map((q) => (
            <Card key={q.id} className={styles.item}>
              <div>
                <span
                  className={
                    q.status === "published" ? styles.live : styles.draft
                  }
                >
                  {q.status}
                </span>
                <h2>{q.title || "Untitled quiz"}</h2>
                <p>
                  {q.questions.length} questions · Updated{" "}
                  {formatDate(q.updatedAt)}
                </p>
              </div>
              <div className={styles.itemActions}>
                {q.status === "published" && (
                  <button onClick={() => copy(q.id)} title="Copy quiz link">
                    <FiCopy />
                  </button>
                )}
                <Link to={`/create/${q.id}`}>
                  <button title="Edit quiz">
                    <FiEdit2 />
                  </button>
                </Link>
                <button onClick={() => setPendingDelete(q)} title="Delete quiz">
                  <FiTrash2 />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal
        open={Boolean(pendingDelete)}
        onClose={() => !deleting && setPendingDelete(null)}
        title="Delete this quiz?"
      >
        <div className={styles.confirm}>
          <p>
            <strong>{pendingDelete?.title || "Untitled quiz"}</strong> will be
            permanently removed. This cannot be undone.
          </p>
          <div>
            <Button
              variant="secondary"
              disabled={deleting}
              onClick={() => setPendingDelete(null)}
            >
              Keep quiz
            </Button>
            <Button
              variant="danger"
              disabled={deleting}
              onClick={confirmDelete}
            >
              {deleting ? "Deleting…" : "Delete quiz"}
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
