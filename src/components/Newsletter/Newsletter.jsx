import { useSubscribe } from "./useSubscribe";
import "./newsletter.css";

export default function Newsletter() {
  const { email, setEmail, status, message, submit } = useSubscribe();

  return (
    <section className="co-news">
      <div className="co-news__box">
        <div className="co-news__content">
          <h2 className="co-news__title">Never miss a verified deal</h2>
          <p className="co-news__text">
            Get the best coupons and deals in your inbox. No spam, unsubscribe any time.
          </p>
        </div>

        <div className="co-news__side">
          <form className="co-news__form" onSubmit={submit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
            />
            <button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Please wait..." : "Subscribe"}
            </button>
          </form>
          <p className="co-news__message" role="status">{message}</p>
        </div>
      </div>
    </section>
  );
}