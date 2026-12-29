// tag::timing[]
export const FPS = 30;

// 120 bpm at 30 fps = 15 frames per beat, so every cut lands on a beat.
export const TRANSITION = 15;

export const SCENES = {
  hook: 105,
  brand: 105,
  tables: 165,
  rewards: 180,
  menu: 150,
  outro: 120,
} as const;

const lengths = Object.values(SCENES);

// During a transition two scenes overlap, so each one shortens the video.
export const TRAILER_DURATION =
  lengths.reduce((sum, n) => sum + n, 0) - (lengths.length - 1) * TRANSITION;
// end::timing[]
