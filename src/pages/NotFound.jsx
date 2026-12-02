import { Btn } from "../components/common.jsx";
import { usePageTitle } from "../utils/helpers.js";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="section notfound">
      <div className="container">
        <p className="mono">Error 404</p>
        <h1 className="display notfound__title">Lost? <em className="mark">Good.</em> That's where learning starts.</h1>
        <p className="notfound__sub">This page doesn't exist. Let's get you back on track.</p>
        <Btn to="/" size="lg">Back to home</Btn>
      </div>
    </section>
  );
}
