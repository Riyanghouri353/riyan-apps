import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <img src="/logo.svg" alt="Riyan Apps logo" width="40" height="40" />
        <span>
          <strong>Riyan Apps</strong>
          <small>Built by Riyan Ghouri</small>
        </span>
      </Link>
      <nav className="main-nav">
        <Link href="/">Store</Link>
        <Link href="/publish" className="nav-cta">Publish your app</Link>
        <Link href="/docs/api">API</Link>
        <Link href="/guidelines">Guidelines</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Riyan Apps</strong> — a public, open-source app store.
        <br />
        This platform is built and owned by <strong>Riyan Ghouri</strong>.
      </div>
      <div className="footer-links">
        <Link href="/publish">Publish your app</Link>
        <Link href="/docs/api">Publish API docs</Link>
        <Link href="/guidelines">Publishing guidelines</Link>
        <Link href="/about">About &amp; open source</Link>
        <a href="https://github.com/Riyanghouri353/riyan-apps" target="_blank" rel="noreferrer">
          Source code on GitHub
        </a>
      </div>
      <p className="footer-note">
        Platform code is MIT licensed. Listed apps and trademarks remain the
        property of their own developers. Always check an app before installing it.
      </p>
    </footer>
  );
}

export function AppIcon({ app, size = 64 }) {
  if (app.iconUrl) {
    return (
      <img
        className="app-icon-img"
        src={app.iconUrl}
        alt={`${app.name} icon`}
        width={size}
        height={size}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className="app-icon"
      style={{ background: app.accent || "#ffb020", width: size, height: size, fontSize: size * 0.34 }}
      aria-hidden="true"
    >
      {app.initials || app.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

export function AppCard({ app }) {
  const href = app.communityId ? `/community/${app.communityId}` : `/app/${app.slug}`;
  return (
    <article className="app-card">
      <AppIcon app={app} />
      <div className="app-card-body">
        <h3>
          <Link href={href}>{app.name}</Link>
        </h3>
        <p className="tagline">{app.tagline}</p>
        <p className="meta">
          {app.developer} · {app.category} · {app.platform}
        </p>
        <div className="card-actions">
          <span className="badge">{app.status}</span>
          <span className="badge badge-soft">v{app.version}</span>
          <Link className="card-link" href={href}>Details</Link>
        </div>
      </div>
    </article>
  );
}

export function AppDetail({ app }) {
  return (
    <main className="page">
      <Link href="/" className="back-link">← Back to store</Link>
      <section className="detail-hero">
        <AppIcon app={app} size={96} />
        <div>
          <h1>{app.name}</h1>
          <p className="tagline big">{app.tagline}</p>
          <p className="meta">
            Developer: <strong>{app.developer}</strong> · {app.category} · {app.platform} ·
            Version {app.version} · Status: {app.status}
          </p>
          <a className="primary-btn" href={app.downloadUrl} target="_blank" rel="noreferrer">
            {app.downloadLabel || "Download / Open"}
          </a>
        </div>
      </section>

      <section className="detail-grid">
        <div className="detail-box">
          <h2>About this app</h2>
          <p>{app.description}</p>
        </div>
        <div className="detail-box">
          <h2>How it works</h2>
          <p>{app.howItWorks}</p>
        </div>
        <div className="detail-box">
          <h2>What it is used for</h2>
          <p>{app.useCase}</p>
        </div>
        <div className="detail-box">
          <h2>Advantages</h2>
          <p>{app.advantages}</p>
        </div>
      </section>
    </main>
  );
}
