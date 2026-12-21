// Player state shared across routes. The <audio> element lives in the layout,
// so playback keeps going while he browses.
export type Track = {
  id: string;
  title: string;
  album: string;
  year: string;
  cover?: string;
  src?: string;
  /** the site's opening song: it plays under the page and never raises the dock */
  ambient?: boolean;
};

type State = {
  track: Track | null;
  playing: boolean;
  elapsed: number;
  duration: number;
  /** the track has no file at all — never set because a browser refused play() */
  failed: boolean;
  /** the browser refused play() without a gesture; the file is fine */
  blocked: boolean;
  volume: number;
};

let state: State = { track: null, playing: false, elapsed: 0, duration: 0, failed: false, blocked: false, volume: 1 };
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
  audio.addEventListener("canplay", () => emit({ failed: false, blocked: false }));
}

export function play(track: Track) {
  if (state.track?.id === track.id) {
    toggle();
    return;
  }
  emit({ track, playing: true, elapsed: 0, duration: 0, failed: !track.src, blocked: false });
  if (!audio || !track.src) return;
  audio.src = track.src;
  // A refused play() is not a missing file: the browser wanted a gesture. Say
  // so, keep the track, and let the next tap try again.
  audio.play().catch(() => emit({ blocked: true, playing: false }));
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
    audio
      .play()
      .then(() => emit({ playing: true, blocked: false }))
      .catch(() => emit({ blocked: true, playing: false }));
  }
}

/** Jump to a point in the track, 0..1. */
export function seek(ratio: number) {
  if (!audio || !state.duration) return;
  audio.currentTime = Math.min(1, Math.max(0, ratio)) * state.duration;
  emit({ elapsed: audio.currentTime });
}

/** 0..1 */
export function setVolume(v: number) {
  const vol = Math.min(1, Math.max(0, v));
  if (audio) audio.volume = vol;
  emit({ volume: vol });
}

/** Close the dock: stop the sound and forget the track. */
export function stop() {
  if (audio) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  emit({ track: null, playing: false, elapsed: 0, duration: 0, failed: false, blocked: false });
}

export function getState() {
  return state;
}
