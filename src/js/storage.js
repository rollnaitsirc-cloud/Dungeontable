const KEY = "dungeon_table_state_v1";

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { maps: [], activeMapId: null };
  } catch {
    return { maps: [], activeMapId: null };
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}
