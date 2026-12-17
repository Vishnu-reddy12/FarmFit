import React, { useEffect, useState } from "react";
import { fields, entries, api } from "../config";
import { refreshCsrfToken } from "../auth";
import Sprout from "../components/Sprout";
import FarmingCarousel from "../components/FarmingCarousel";
import CropResult from "./CropResult";
const DEMO_MODE = false;
export default function CropPlanner({ onLogout }) {
  const [values, setValues] = useState(() => entries(false));
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const filled = fields.filter(([k]) => values[k] !== "").length;
  function reset(sample) {
    setValues(entries(sample));
    setErrors({});
    setResult(null);
  }
  async function submit(event) {
  event.preventDefault();
      setBusy(true);
    if (busy) return;
    const invalid = {},
      payload = {};
    for (const [k, label, , min, max] of fields) {
      const raw = values[k],
        n = Number(raw);
      if (!raw) invalid[k] = "Enter " + label.toLowerCase() + ".";
      else if (!Number.isFinite(n) || n < min || (max != null && n > max))
        invalid[k] =
          max == null
            ? "Enter " + min + " or more."
            : "Enter a value from " + min + " to " + max + ".";
      else payload[k] = n;
    }
    setErrors(invalid);
    setResult(null);
    if (Object.keys(invalid).length) {
      document.getElementById(Object.keys(invalid)[0])?.focus();
      setBusy(false);
      return;
    }
    if (!api) {
      setResult({ crop: "Rice", isDemo: true });
      setBusy(false);
      return;
    }
    setBusy(true);
    try {
      const csrfToken = await refreshCsrfToken();
      const response = await fetch(api, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.status === 400) {
        setErrors(
          Object.fromEntries(
            fields
              .filter(([k]) => Array.isArray(data[k]))
              .map(([k]) => [k, data[k][0]]),
          ),
        );
        setResult({
          title: "Check your inputs",
          text: "Review the field messages and try again.",
        });
        return;
      }
      if (!response.ok || typeof data.crop !== "string" || !data.crop.trim())
        throw new Error();
     setResult({ crop: data.crop.trim(), isDemo: false });
    } 
    catch {
      setResult({
        title: "Could not get a recommendation",
        text: "Your values are still in the form. Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }
  function renderField([k, label, sample, min, max]) {
    return (
      <div className="field" key={k}>
        <label htmlFor={k}>{label}</label>
        <input
          id={k}
          type="number"
          inputMode="decimal"
          step="any"
          min={min}
          max={max}
          required
          disabled={busy}
          placeholder={"e.g. " + sample}
          value={values[k]}
          aria-invalid={Boolean(errors[k])}
          aria-describedby={errors[k] ? k + "-error" : undefined}
          onChange={(e) => {
            setValues({ ...values, [k]: e.target.value });
            setErrors({ ...errors, [k]: undefined });
            setResult(null);
          }}
        />
        {errors[k] && <small id={k + "-error"}>{errors[k]}</small>}
      </div>
    );
  }
   

  return (
    <>
      <main className="shell">
        <section className="hero">
          <div className="intro">
            <div className="eyebrow">● &nbsp; CROP PLANNING TOOL</div>
            <h1>
              What should you
              <br />
              <em>grow next?</em>
            </h1>
            <p>
              Enter your soil and weather conditions to prepare a crop
              recommendation for your field.
            </p>
            <a className="button primary" href="#planner">
              Open crop planner <span aria-hidden="true">↓</span>
            </a>
          </div>
          <FarmingCarousel />
        </section>
        <section className="planner" id="planner">
          <div className="section-head">
            <div>
              <div className="eyebrow">FIELD DETAILS</div>
              <h2>Crop recommendation</h2>
              <p>
                Use values from the same plot. All seven fields are required.
              </p>
            </div>
            <button
              className="button secondary"
              type="button"
              disabled={busy}
              onClick={() => reset(true)}
            >
              Use sample values
            </button>
          </div>
          {result?.crop ? (
            <CropResult
            crop={result.crop}
            isDemo={result.isDemo}
            onBack={() => setResult(null)}
         />
    ) : (
  <div className="layout">
            <form className="card" noValidate onSubmit={submit}>
              <fieldset>
                <legend>
                  01 <span>Soil profile</span>
                </legend>
                <div className="fields">
                  {fields.slice(0, 4).map(renderField)}
                </div>
              </fieldset>
              <fieldset>
                <legend>
                  02 <span>Weather conditions</span>
                </legend>
                <div className="fields">{fields.slice(4).map(renderField)}</div>
              </fieldset>
              <div className="actions">
                <button className="button primary" disabled={busy}>
                  {busy ? "Predicting…" : "Predict"}{" "}
                  {!busy && <span aria-hidden="true">→</span>}
                </button>
                <button
                  className="clear"
                  type="button"
                  disabled={busy}
                  onClick={() => reset(false)}
                >
                  Clear
                </button>
              </div>
            </form>
            <aside className="side">
              <span className="mark">
                <Sprout />
              </span>
              <h3>Field checklist</h3>
              <p>{filled} of 7 values entered</p>
              <progress
                aria-label="Form fields filled"
                value={filled}
                max="7"
              />
              <p className="note">
                Have a soil test report handy? Use its nitrogen, phosphorus,
                potassium and pH values.
              </p>
              <div aria-live="polite">
                {result && (
                  <div className="result">
                    <strong>{result.title}</strong>
                    <p>{result.text}</p>
                  </div>
                )}
              </div>
            </aside>
          </div>
    )}
        </section>
      </main>
    </>
  );
}
