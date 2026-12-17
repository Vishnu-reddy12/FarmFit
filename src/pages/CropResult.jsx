import { cropGuides } from "../config";

export default function CropResult({ crop, isDemo, onBack }) {
  const key = String(crop)
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");
  const guide = cropGuides[key] || cropGuides.default;
  const name = guide.name || String(crop).trim();
  const query = encodeURIComponent(`how to grow ${name} crop farming`);
  const videoLinks = guide.videos?.length
    ? guide.videos.map((video) => [
        video.title,
        `https://www.youtube.com/watch?v=${video.videoId}`,
        `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
      ])
    : [
        ["Complete growing guide", `https://www.youtube.com/results?search_query=${query}`, guide.image],
        ["Soil and seed preparation", `https://www.youtube.com/results?search_query=${encodeURIComponent(`how to prepare soil and sow ${name}`)}`, guide.image],
        ["Fertilizer and crop care", `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} fertilizer watering and pest care`)}`, guide.image],
      ];
  const fertilizers = guide.fertilizers || cropGuides.default.fertilizers;
  const organic = guide.organic || cropGuides.default.organic;
  const fertilizerImages =
    guide.fertilizerImages || cropGuides.default.fertilizerImages;
  const organicImages = guide.organicImages || cropGuides.default.organicImages;

  return (
    <section className="recommendation-result">
      <button className="back-link" type="button" onClick={onBack}>
        ← Back to form
      </button>

      <div className="crop-hero">
        <img src={guide.image} alt={`${name} growing in a farm`} />
        <div className="crop-hero-shade" />
        <div className="crop-hero-copy">
          <span>
            {isDemo ? "FarmFit demo result" : "FarmFit prediction result"}
          </span>
          <h1>{name}</h1>
          <p>{guide.description}</p>
        </div>
      </div>

      <div className="guide-grid">
        <article className="guide-card">
          <span className="guide-number">01</span>
          <h2>Growing essentials</h2>
          <p>{guide.description}</p>
        </article>

        <article className="guide-card">
          <span className="guide-number">02</span>
          <h2>Recommended fertilizers</h2>
          <div className="input-photo-grid">
            {fertilizers.map((item, index) => (
              <div className="input-photo-card" key={item}>
                <img src={fertilizerImages[index]} alt={item} loading="lazy" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="guide-card organic">
          <span className="guide-number">03</span>
          <h2>Organic options</h2>
          <div className="input-photo-grid">
            {organic.map((item, index) => (
              <div className="input-photo-card" key={item}>
                <img src={organicImages[index]} alt={item} loading="lazy" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      <section className="video-section">
        <div className="video-heading">
          <div>
            <span className="eyebrow">LEARN BEFORE YOU GROW</span>
            <h2>How to grow {name}</h2>
          </div>
          <p>Open YouTube for practical videos in your language and region.</p>
        </div>
        <div className="video-grid">
          {videoLinks.map(([title, link, thumbnail], index) => (
            <a
              className="video-card"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              key={title}
            >
              <div className="video-thumb">
                <img
                  src={thumbnail}
                  alt={`YouTube thumbnail for ${title}`}
                  loading="lazy"
                />
                <span className="play-button" aria-hidden="true">▶</span>
              </div>
              <div>
                <span>0{index + 1} · YouTube</span>
                <h3>{title}</h3>
                <p>Watch practical {name} growing guidance</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {isDemo && (
        <p className="demo-result-note">
          Sample recommendation: the Django prediction service is not connected.
        </p>
      )}
    </section>
  );
}
