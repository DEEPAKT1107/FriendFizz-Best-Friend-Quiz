import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheckCircle, FiClock, FiShare2 } from "react-icons/fi";
import Button from "../../components/Button/Button";
import Card from "../../components/Card/Card";
import styles from "./Home.module.css";
const features = [
  [
    "Make it yours",
    "Craft as many delightfully specific questions as you like.",
    FiCheckCircle,
  ],
  [
    "Share instantly",
    "Your quiz gets a unique link and a memorable six-letter code.",
    FiShare2,
  ],
  [
    "Watch the reveal",
    "Friends get a polished result moment with their score.",
    FiClock,
  ],
];
export default function Home() {
  return (
    <>
      <section className={`container ${styles.hero}`}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="eyebrow">Friendship, quantified</p>
          <h1 className="title">
            How well do your friends <em>really</em> know you?
          </h1>
          <p className="subtitle">
            Build a tiny test of friendship, send it to your people, and let the
            glorious truth unfold.
          </p>
          <div className={styles.cta}>
            <Link to="/create">
              <Button>
                Make my quiz <FiArrowRight />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary">How it works</Button>
            </Link>
          </div>
        </motion.div>
        <motion.div
          className={`glass ${styles.preview}`}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <span>QUESTION 03 / 05</span>
          <h3>What is my ultimate comfort food?</h3>
          <div>🍕 Pizza night</div>
          <div>🍜 Ramen forever</div>
          <div>🥞 Sunday pancakes</div>
          <small>Tap the answer that feels right</small>
        </motion.div>
      </section>
      <section className="section">
        <div className="container">
          <p className="eyebrow">Built for your inner circle</p>
          <h2 className={styles.sectionTitle}>
            A little spark for every group chat.
          </h2>
          <div className={styles.features}>
            {features.map(([title, copy, Icon]) => (
              <Card key={title}>
                <Icon className={styles.icon} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className={`container ${styles.steps}`}>
        <p className="eyebrow">As easy as 1, 2, fizz</p>
        <div>
          {[
            "Write questions only your friends could ace.",
            "Publish and send your unique quiz link.",
            "See who has been paying attention.",
          ].map((x, i) => (
            <article key={x}>
              <b>0{i + 1}</b>
              <p>{x}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className={`container ${styles.faq}`}>
          <p className="eyebrow">Good to know</p>
          <h2>Frequently asked questions</h2>
          <details open>
            <summary>Is FriendFizz free?</summary>
            <p>Yes. Create, share and play as many quizzes as you want.</p>
          </details>
          <details>
            <summary>Do friends need an account?</summary>
            <p>Nope. Anyone with the link can jump straight into your quiz.</p>
          </details>
          <details>
            <summary>Can I change a quiz later?</summary>
            <p>Absolutely — open it from your dashboard and update away.</p>
          </details>
        </div>
      </section>
    </>
  );
}
