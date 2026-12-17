import React, { useEffect, useState } from "react";
import { farmPhotos, landingPhotos } from "../config";
export default function LandingPage({ onNavigate }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % landingPhotos.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <main className="landing-main">
      <section className="landing-hero" aria-label="FarmFit introduction">
        {landingPhotos.map((photo, index) => (
          <div
            className={"landing-backdrop" + (index === active ? " active" : "")}
            key={photo.src}
            aria-hidden="true"
          >
            <img
              src={photo.src}
              alt=""
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </div>
        ))}
        <div className="landing-shade" />
        <div className="landing-content shell" key={active}>
          <span className="landing-eyebrow">
            <i />
            {landingPhotos[active].eyebrow}
          </span>
          <h1>{landingPhotos[active].title}</h1>
          <p>{landingPhotos[active].text}</p>
          <div className="landing-actions">
            <button
              className="button landing-primary"
              type="button"
              onClick={() => onNavigate("register")}
            >
              Get started
              <span aria-hidden="true">→</span>
            </button>
            <button
              className="landing-login"
              type="button"
              onClick={() => onNavigate("login")}
            >
              Already have an account?
              <strong>Log in</strong>
            </button>
          </div>
        </div>
        <div className="landing-pagination" aria-label="Choose a landing photo">
          {landingPhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Show slide ${index + 1}: ${photo.eyebrow}`}
              aria-current={index === active ? "true" : undefined}
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </section>
      <section className="landing-features shell">
        <div className="feature-heading">
          <div>
            <span className="eyebrow">YOUR FARM, YOUR FUTURE</span>
            <h2>Everything grows from a good plan.</h2>
          </div>
          <p>
            Useful resources for every stage, from preparing the field to
            bringing in the harvest.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <img
              src={farmPhotos[0].src}
              alt="Green farmland ready for planting"
              loading="lazy"
            />
            <div>
              <span>01 · PLAN</span>
              <h3>Choose what to grow</h3>
              <p>Use your field conditions to explore a crop recommendation.</p>
            </div>
          </article>
          <article className="feature-card">
            <img
              src={landingPhotos[1].src}
              alt="Harvesting machine working in a crop field"
              loading="lazy"
            />
            <div>
              <span>02 · GROW</span>
              <h3>Tools for the season</h3>
              <p>Find farm supplies and equipment to support your work.</p>
            </div>
          </article>
          <article className="feature-card">
            <img
              src={farmPhotos[2].src}
              alt="Fresh produce at a farmers market"
              loading="lazy"
            />
            <div>
              <span>03 · HARVEST</span>
              <h3>Stay market-ready</h3>
              <p>Check market prices and discover useful farmer resources.</p>
            </div>
          </article>
        </div>
        <div className="landing-bottom-cta">
          <div>
            <span className="eyebrow">LET'S GROW SOMETHING GOOD</span>
            <h2>Your next season starts here.</h2>
          </div>
          <button
            className="button primary"
            type="button"
            onClick={() => onNavigate("register")}
          >
            Create your account <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </main>
  );
}
