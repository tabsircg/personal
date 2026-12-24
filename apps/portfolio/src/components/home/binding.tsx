export function Binding() {
  return (
    <svg className="home__binding" aria-hidden="true">
      <defs>
        <pattern
          id="binding"
          x="50%"
          width="32"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <rect
            className="home__hole"
            x="10"
            y="22"
            width="12"
            height="12"
            rx="3"
          />
          <path className="home__wire" d="M13.5 -4V27M18.5 -4V27" />
        </pattern>
      </defs>
      <rect width="100%" height="48" fill="url(#binding)" />
    </svg>
  );
}
