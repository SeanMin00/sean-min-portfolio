import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="container not-found-inner">
        <p className="project-kicker">404</p>
        <h1>This project page does not exist.</h1>
        <p>
          The route may have changed, or the case study has not been published yet.
        </p>
        <Link href="/" className="btn primary">
          Back to homepage
        </Link>
      </div>
    </main>
  );
}

