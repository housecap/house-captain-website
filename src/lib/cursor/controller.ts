export type CursorMode = false | "open" | "read";

type Listener = (mode: CursorMode) => void;

let mode: CursorMode = false;
const listeners = new Set<Listener>();

function setMode(next: CursorMode): void {
  if (mode === next) return;
  mode = next;
  listeners.forEach((fn) => fn(mode));
}

export function showCursor(type: "open" | "read"): void {
  setMode(type);
}

export function hideCursor(): void {
  setMode(false);
}

export function getCursorMode(): CursorMode {
  return mode;
}

export function subscribeCursor(listener: Listener): () => void {
  listeners.add(listener);
  listener(mode);
  return () => {
    listeners.delete(listener);
  };
}
