export function Binding() {
  return (
    <svg className="home__binding" aria-hidden="true">
      <defs>
        <pattern
          id="binding"
          x="50%"
          width="32"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <rect
            className="home__hole"
            x="10"
            y="14"
            width="12"
            height="12"
            rx="3"
          />
          <path className="home__wire" d="M13.5 -4V19M18.5 -4V19" />
        </pattern>
      </defs>
      <rect width="100%" height="36" fill="url(#binding)" />
    </svg>
  );
}
