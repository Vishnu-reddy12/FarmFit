import React, { useEffect, useState } from "react";
import { farmPhotos } from "../config";
export default function FarmingCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % farmPhotos.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);
  function showSlide(index) {
    setActive((index + farmPhotos.length) % farmPhotos.length);
  }
  return (
    <div
      className="farm-carousel"
      role="region"
      aria-label="Farm photos"
      aria-roledescription="carousel"
    >
      {farmPhotos.map((photo, index) => (
        <div
          className={"farm-slide" + (index === active ? " active" : "")}
          key={photo.src}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${farmPhotos.length}`}
          aria-hidden={index !== active}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
          <div className="photo-caption">{photo.title}</div>
        </div>
      ))}
      <div className="carousel-controls">
        <button
          className="carousel-arrow"
          type="button"
          aria-label="Previous farm photo"
          onClick={() => showSlide(active - 1)}
        >
          ‹
        </button>
        <div className="carousel-dots" aria-label="Choose a farm photo">
          {farmPhotos.map((photo, index) => (
            <button
              className={"carousel-dot" + (index === active ? " active" : "")}
              key={photo.src}
              type="button"
              aria-label={`Show photo ${index + 1}: ${photo.title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => showSlide(index)}
            />
          ))}
        </div>
        <button
          className="carousel-arrow"
          type="button"
          aria-label="Next farm photo"
          onClick={() => showSlide(active + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
