export default function CropResult({ crop, isDemo, onBack }) {
  return (
    <section className="card">
      <p>{isDemo ? 'FarmFit · Demo result' : 'FarmFit · Prediction result'}</p>
      <h1>Recommended crop: {crop}</h1>
      <p>{isDemo
        ? 'Sample only. Django is not connected.'
        : 'Verify suitability locally before planting.'}</p>
      <button className="button secondary" type="button" onClick={onBack}>
        Back to form
      </button>
    </section>
  );
}