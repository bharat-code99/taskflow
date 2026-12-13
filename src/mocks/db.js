const STORAGE_KEY = "taskflow-db";

const seed = () => ({
  users: [
    { id: "u1", name: "Demo User", email: "demo@taskflow.dev", password: "demo1234" },
  ],
  sessions: {}, // token -> userId
  boards: [],
  memberships: [], // { boardId, userId, role }
  columns: [],
  cards: [],
  comments: [],
});

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* corrupted data: fall through to a fresh seed */
  }
  return seed();
}

export const db = load();

export function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDb() {
  Object.assign(db, seed());
  save();
}