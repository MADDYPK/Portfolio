import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-inner">
        <span className="chip">404 · Page not found</span>
        <h1 className="not-found-code" aria-hidden="true">
          404
        </h1>
        <h2 className="section-title">
          Lost in the <em>void</em>
        </h2>
        <p className="section-lead not-found-lead">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="not-found-actions">
          <Link className="btn btn--red" href="/">
            ← Back to home
          </Link>
          <Link className="btn btn--line" href="/#work">
            View projects
          </Link>
        </div>
      </div>
    </main>
  )
}
