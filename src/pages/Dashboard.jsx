import React from "react";
export default function Dashboard({ user, onNavigate }) {
  return (
    <main className="shell planner">
      <div className="section-head">
        <div>
          <div className="eyebrow">FARMER DASHBOARD</div>
          <h1>Welcome, {user.name}!</h1>
          <p>Choose a tool to manage your next growing season.</p>
        </div>
      </div>
      <div className="feature-grid">
        <article className="card">
          <h2>Crop recommendation</h2>
          <p>Find a suitable crop using soil and weather inputs.</p>
          <button
            className="button primary"
            onClick={() => onNavigate("planner")}
          >
            Open crop planner
          </button>
        </article>
        {[
          ["Market Prices", "https://agmarknet.gov.in/"],
          ["Farm Store", "https://www.agribegri.com/"],
          ["Government Schemes", "https://pmkisan.gov.in/"],
        ].map(([name, url]) => (
          <article className="card" key={name}>
            <h2>{name}</h2>
            <a
              className="button secondary"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
