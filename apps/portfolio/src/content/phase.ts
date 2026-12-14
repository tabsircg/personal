export const PHASE_RELEASE = {
  version: "1.0",
  bytes: 300589,
  sha256: "1223fb815b08d3a6231156dbd715341e01e70503650c80bc65e172ca4554f244",
  updated: "2026-12-13",
} as const;

export const PHASE_PATH = "/engineering/phase";
export const PHASE_APK = `${PHASE_PATH}/Phase.apk`;
export const PHASE_REQUIRES = "Android 12 or newer";

export const PHASE_SCREENS = [
  {
    src: `${PHASE_PATH}/talk.webp`,
    alt: "Phase showing a crew member talking over a direct link, with the waveform and the crew list",
    cap: "Someone talking",
  },
  {
    src: `${PHASE_PATH}/beep.webp`,
    alt: "Phase showing a multimeter's continuity beep arriving from a crew member's phone",
    cap: "A meter's beep",
  },
  {
    src: `${PHASE_PATH}/link.webp`,
    alt: "Phase's connection panel comparing the Wi-Fi link with a direct phone-to-phone link",
    cap: "Both links, measured",
  },
] as const;

export const PHASE_STEPS = [
  {
    lead: "Download it on the phone.",
    text: "Open Phase.apk from the notification or from Downloads.",
  },
  {
    lead: "Allow the install.",
    text: "If Android asks, let your browser install unknown apps, then tap Install.",
  },
  {
    lead: "Pair the crew.",
    text: "Open Phase on two phones and tap Add a phone. Pairing takes about ten seconds, once per phone.",
  },
] as const;

export const PHASE_FEATURES = [
  {
    tone: "rx",
    name: "No router needed",
    text: "Phones find each other on the same Wi-Fi or a phone hotspot. With neither, one phone hosts a direct link and the rest join. Phase measures every link and talks over the fastest.",
  },
  {
    tone: "tx",
    name: "Talk with the volume key",
    text: "With Phase open, hold either volume key to talk, gloves on. The link stays up in the background until you end it.",
  },
  {
    tone: "beep",
    name: "Send your meter's beep",
    text: "Switch to Meter and hold the phone near a multimeter. The crew hears its continuity tone as a clean beep.",
  },
  {
    tone: "ink",
    name: "Only your crew can listen",
    text: "Voice goes straight from phone to phone, never through a server, encrypted with a key only your paired phones hold.",
  },
] as const;
