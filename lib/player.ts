// Player state shared across routes. The <audio> element lives in the layout,
// so playback keeps going while he browses.
export type Track = {
  id: string;
  title: string;
  album: string;
  year: string;
  cover?: string;
  src?: string;
};

type State = {
  track: Track | null;
  playing: boolean;
  elapsed: number;
  duration: number;
  failed: boolean;
};

let state: State = { track: null, playing: false, elapsed: 0, duration: 0, failed: false };
const listeners = new Set<(s: State) => void>();
let audio: HTMLAudioElement | null = null;

export function subscribe(fn: (s: State) => void): () => void {
  listeners.add(fn);
  fn(state);
  return () => {
    listeners.delete(fn);
  };
}

function emit(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l(state));
}

export function attach(el: HTMLAudioElement | null) {
  audio = el;
  if (!audio) return;
  audio.addEventListener("timeupdate", () => emit({ elapsed: audio!.currentTime }));
  audio.addEventListener("loadedmetadata", () => emit({ duration: audio!.duration || 0 }));
  audio.addEventListener("ended", () => emit({ playing: false }));
  audio.addEventListener("error", () => emit({ failed: true, playing: false }));
  // A late error from the previous source must not keep the new track marked
  // broken: once the current source can play, the failure is over.
  audio.addEventListener("canplay", () => emit({ failed: false }));
}

export function play(track: Track) {
  if (state.track?.id === track.id) {
    toggle();
    return;
  }
  emit({ track, playing: true, elapsed: 0, duration: 0, failed: !track.src });
  if (!audio || !track.src) return;
  audio.src = track.src;
  audio.play().catch(() => emit({ failed: true, playing: false }));
}

export function toggle() {
  if (!state.track) return;
  if (!audio || !state.track.src) {
    emit({ failed: true, playing: false });
    return;
  }
  if (state.playing) {
    audio.pause();
    emit({ playing: false });
  } else {
    audio.play().then(() => emit({ playing: true, failed: false })).catch(() => emit({ failed: true }));
  }
}

export function getState() {
  return state;
}
