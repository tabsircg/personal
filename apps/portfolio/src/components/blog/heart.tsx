const HEART =
  "M50 87C22 71 4 51 4 30 4 16 15 6 28 6 38 6 46 12 50 22 54 12 62 6 72 6 85 6 96 16 96 30 96 51 78 71 50 87Z";
const WAVE =
  "M-100 5 Q-75 2 -50 5 Q-25 8 0 5 Q25 2 50 5 Q75 8 100 5 Q125 2 150 5 Q175 8 200 5 V110 H-100 Z";

export function Heart({ slug }: { slug: string }) {
  return (
    <div className="felt" data-felt={slug}>
      <button
        type="button"
        className="heart-btn"
        aria-label="Tap to add warmth"
        aria-pressed="false"
      >
        <span className="heart-stage">
          <svg className="heart-svg" viewBox="0 0 100 100" aria-hidden="true">
            <clipPath id="heart-shape">
              <path d={HEART} />
            </clipPath>
            <g clip-path="url(#heart-shape)">
              <g className="water-rise">
                <path className="wave" d={WAVE} />
              </g>
            </g>
            <path className="heart-line" d={HEART} />
          </svg>
        </span>
      </button>
      <p aria-live="polite">
        Felt by <strong data-felt-total>-</strong>
        <span className="felt__own">
          <span data-felt-own>-</span> of 50 from you
        </span>
      </p>
    </div>
  );
}
