// localStorage can be unavailable (private mode, blocked storage) — never let that break the app.
export function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export interface Attempt {
  date: number;
  score: number;
  total: number;
  level: string;
  topic: string;
  /** Missing on attempts saved before the Java subject was added; those are IT2221. */
  subject?: string;
}

export const KEYS = {
  attempts: "foc.attempts",
  subject: "it.subject",
};

/** Per-subject keys. IT2221 keeps its original keys so saved progress carries over. */
export const subjectKey = (subject: string, name: "knownCards" | "examSettings") =>
  subject === "foc" ? `foc.${name}` : `${subject}.${name}`;
