const SCHEDULE_URL = "https://helltides.com/api/schedule";
const BOSS_WINDOW_MS = 15 * 60 * 1000;
const CACHE_TTL_MS  = 20 * 60 * 1000;

const BOSS_EMOJIS = {
  "Ashava":         "🐉",
  "Avarice":        "💰",
  "Wandering Death":"💀",
  "Azmodan":        "😈",
};

let _cache    = null;
let _cacheAt  = 0;

async function fetchSchedule() {
  const now = Date.now();
  if (_cache && now - _cacheAt < CACHE_TTL_MS) return _cache;

  const res  = await fetch(SCHEDULE_URL);
  const data = await res.json();
  _cache   = data.world_boss.sort((a, b) => a.timestamp - b.timestamp);
  _cacheAt = now;
  return _cache;
}

async function getWorldBossStatus() {
  const entries = await fetchSchedule();
  const now     = Date.now();

  for (const entry of entries) {
    const spawnMs = new Date(entry.startTime).getTime();
    const endMs   = spawnMs + BOSS_WINDOW_MS;
    const zone    = entry.zone?.[0]?.name ?? "";

    if (now >= spawnMs && now < endMs) {
      return {
        boss: { name: entry.boss, emoji: BOSS_EMOJIS[entry.boss] ?? "👹", zone },
        isActive: true,
        secondsUntil: 0,
        secondsLeft: Math.floor((endMs - now) / 1000),
        spawnAt: new Date(spawnMs),
      };
    }

    if (spawnMs > now) {
      return {
        boss: { name: entry.boss, emoji: BOSS_EMOJIS[entry.boss] ?? "👹", zone },
        isActive: false,
        secondsUntil: Math.floor((spawnMs - now) / 1000),
        secondsLeft: 0,
        spawnAt: new Date(spawnMs),
      };
    }
  }

  throw new Error("Brak danych z harmonogramu");
}

function formatCountdown(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
  if (m > 0) return `${m}m ${String(s).padStart(2, "0")}s`;
  return `${s}s`;
}

function invalidateBossCache() {
  _cacheAt = 0;
}

export { getWorldBossStatus, formatCountdown, invalidateBossCache };
