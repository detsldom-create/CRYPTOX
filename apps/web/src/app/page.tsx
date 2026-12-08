import Link from "next/link";

async function checkApi(): Promise<boolean> {
  const baseUrl = process.env.API_BASE_URL ?? "http://localhost:3001";

  try {
    const response = await fetch(`${baseUrl}/api/v1/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(2000)
    });

    if (!response.ok) {
      return false;
    }

    const health: unknown = await response.json();
    return (
      typeof health === "object" &&
      health !== null &&
      "status" in health &&
      health.status === "ok" &&
      "service" in health &&
      health.service === "cryptox-api"
    );
  } catch {
    return false;
  }
}

export default async function Home() {
  const apiAvailable = await checkApi();

  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="wordmark" href="/" aria-label="CryptoX home">
          <span className="brand-mark" aria-hidden="true">
            C
          </span>
          CryptoX
        </Link>
        <span className="topbar-label">EXCHANGE INFRASTRUCTURE</span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">BUILT ON TRUST. DESIGNED FOR PRECISION.</p>
        <h1 id="page-title">
          A stronger foundation
          <br />
          for digital assets.
        </h1>
        <p className="intro">
          CryptoX is under development. We are building the core exchange
          platform before enabling accounts, wallets, or trading.
        </p>

        <div className="status-card" role="status" aria-live="polite">
          <span
            className={`status-indicator ${apiAvailable ? "is-online" : "is-offline"}`}
            aria-hidden="true"
          />
          <div>
            <p className="status-title">
              API {apiAvailable ? "responding" : "unavailable"}
            </p>
            <p className="status-detail">
              {apiAvailable
                ? "The CryptoX API health endpoint returned a valid response."
                : "Start the API with pnpm dev to enable the live health check."}
            </p>
          </div>
        </div>
      </section>

      <section className="scope" aria-labelledby="scope-title">
        <div className="section-heading">
          <p className="eyebrow">DEVELOPMENT STATUS</p>
          <h2 id="scope-title">A deliberate first step</h2>
        </div>
        <div className="scope-grid">
          <article className="scope-item">
            <span className="scope-index">01</span>
            <h3>Platform foundation</h3>
            <p>TypeScript workspace, web application, and versioned API.</p>
            <span className="scope-state">IN PROGRESS</span>
          </article>
          <article className="scope-item">
            <span className="scope-index">02</span>
            <h3>Accounts &amp; custody</h3>
            <p>Authentication, ledger, and wallet controls are not implemented.</p>
            <span className="scope-state is-planned">NOT AVAILABLE</span>
          </article>
          <article className="scope-item">
            <span className="scope-index">03</span>
            <h3>Spot trading</h3>
            <p>Order management and market data are not implemented.</p>
            <span className="scope-state is-planned">NOT AVAILABLE</span>
          </article>
        </div>
      </section>

      <footer className="footer">
        <span>CryptoX</span>
        <span>No live trading or financial services are available.</span>
      </footer>
    </main>
  );
}
