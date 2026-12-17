import Link from "next/link";

export default function NotFound() {
  return (
    <div className="project-page wrap">
      <h1>Page not found</h1>
      <p>That page does not exist or has moved.</p>
      <Link className="button button-solid" href="/">
        Back to the portfolio
      </Link>
    </div>
  );
}
