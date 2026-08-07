import styles from "./About.module.css";
export default function About() {
  return (
    <section className={`container section ${styles.about}`}>
      <p className="eyebrow">About FriendFizz</p>
      <h1 className="title">
        More than a quiz.
        <br />A friendship time capsule.
      </h1>
      <p className="subtitle">
        FriendFizz turns the beautifully specific details of a friendship into a
        playful moment worth sharing. Make a quiz for a birthday, a reunion, or
        just because your group chat needs fresh material.
      </p>
      <div className="glass">
        <h2>Say hello</h2>
        <p>
          Questions, feedback, or a very strong opinion about pineapple on
          pizza? Reach us at{" "}
          <a href="mailto:hello@friendfizz.app">hello@friendfizz.app</a>.
        </p>
      </div>
    </section>
  );
}
