import type { ProjectClip as Clip } from "@/content/home";
import { cssVars } from "@/lib/css-vars";

export function ProjectClip({ clip }: { clip: Clip }) {
  return (
    <div className="home__clip">
      <div
        className="home__screen"
        style={cssVars({ "--ratio": clip.height / clip.width })}
      >
        <video
          src={clip.src}
          poster={clip.poster}
          width={clip.width}
          height={clip.height}
          aria-label={clip.label}
          muted
          loop
          playsinline
          preload="none"
        />
      </div>
      <div className="home__clipBar">
        <button type="button" data-clip="play">
          Play
        </button>
        {clip.hasSound ? (
          <button type="button" data-clip="sound">
            Turn sound on
          </button>
        ) : null}
      </div>
    </div>
  );
}
