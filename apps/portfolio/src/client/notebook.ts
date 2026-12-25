import { searchArchive } from "./archive";
import { offerEmail } from "./closing-email";
import { copyCode, copyLink } from "./copy-button";
import { drawMarks } from "./draw-on-view";
import { countHearts } from "./hearts";
import { weighTitle } from "./intro-title";
import { playClips } from "./project-clip";
import { startSoundSwitch } from "./sound-switch";
import { markSection } from "./stub";
import { followHeadings } from "./toc";
import { startTurning } from "./turn";

startSoundSwitch();
startTurning([
  markSection,
  weighTitle,
  drawMarks,
  playClips,
  offerEmail,
  followHeadings,
  searchArchive,
  countHearts,
  copyLink,
  copyCode,
]);
