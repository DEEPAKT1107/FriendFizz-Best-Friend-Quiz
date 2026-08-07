import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { db, firebaseEnabled } from "./config";
const quizKey = "friendfizz-quizzes",
  resultKey = "friendfizz-results";
const read = (key) => JSON.parse(localStorage.getItem(key) || "[]");
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const makeId = () => Math.random().toString(36).slice(2, 10);
export const quizService = {
  async list() {
    if (firebaseEnabled) {
      const s = await getDocs(
        query(collection(db, "quizzes"), orderBy("updatedAt", "desc")),
      );
      return s.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
    return read(quizKey).sort((a, b) => b.updatedAt - a.updatedAt);
  },
  async get(id) {
    if (firebaseEnabled) {
      const s = await getDoc(doc(db, "quizzes", id));
      return s.exists() ? { id: s.id, ...s.data() } : null;
    }
    return read(quizKey).find((q) => q.id === id) || null;
  },
  async save(quiz) {
    const data = {
      ...quiz,
      id: quiz.id || makeId(),
      updatedAt: Date.now(),
      createdAt: quiz.createdAt || Date.now(),
    };
    if (firebaseEnabled) {
      await setDoc(doc(db, "quizzes", data.id), data);
      return data;
    }
    const all = read(quizKey);
    write(
      quizKey,
      all.some((q) => q.id === data.id)
        ? all.map((q) => (q.id === data.id ? data : q))
        : [data, ...all],
    );
    return data;
  },
  async remove(id) {
    if (firebaseEnabled) return deleteDoc(doc(db, "quizzes", id));
    write(
      quizKey,
      read(quizKey).filter((q) => q.id !== id),
    );
  },
  async saveResult(attempt) {
    const data = { ...attempt, id: makeId(), createdAt: Date.now() };
    if (firebaseEnabled) {
      const ref = await addDoc(collection(db, "quizResults"), data);
      return { ...data, id: ref.id };
    }
    const all = read(resultKey);
    write(resultKey, [data, ...all]);
    return data;
  },
  async getResult(id) {
    if (firebaseEnabled) {
      const s = await getDoc(doc(db, "quizResults", id));
      return s.exists() ? { id: s.id, ...s.data() } : null;
    }
    return read(resultKey).find((result) => result.id === id) || null;
  },
};
