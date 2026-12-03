import { useState } from "react";

// one picture at a time, stepped with < >; wraps around at both ends
export default function Carousel({ label, slides }) {
  const [index, setIndex] = useState(0);
  const step = (by) => setIndex((i) => (i + by + slides.length) % slides.length);
  const { src, alt } = slides[index];

  return (
    <div className="carousel" role="group" aria-label={label}>
      <img className="screenshot-image" src={src} alt={alt} />
      <div className="carousel__controls">
        <button
          type="button"
          className="textbtn carousel__button"
          aria-label="Previous screenshot"
          onClick={() => step(-1)}
        >
          &lt;
        </button>
        <span className="meta" aria-live="polite">
          {index + 1} / {slides.length}
        </span>
        <button
          type="button"
          className="textbtn carousel__button"
          aria-label="Next screenshot"
          onClick={() => step(1)}
        >
          &gt;
        </button>
      </div>
    </div>
  );
}
