import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
export default function NotFound() {
  return (
    <section className="container section" style={{ textAlign: "center" }}>
      <p className="eyebrow">404</p>
      <h1 className="title">This page fizzled out.</h1>
      <Link to="/">
        <Button>Back home</Button>
      </Link>
    </section>
  );
}
