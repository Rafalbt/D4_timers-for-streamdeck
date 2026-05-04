/**
 * Diablo 4 Helltide timers
 *
 * Since Season 4 (Loot Reborn): 55 min active, 5 min break, 60 min total cycle.
 * Epoch reference: community-verified Helltide start (UTC), Season 4 launch.
 * Source: https://helltides.com
 */

const HELLTIDE_EPOCH_UTC   = new Date("2024-05-14T17:00:00Z").getTime();
const HELLTIDE_CYCLE_MS    = 60 * 60 * 1000;
const HELLTIDE_ACTIVE_MS   = 55 * 60 * 1000;

const HELLTIDE_ZONES = [
  { name: "Fractured Peaks", emoji: "🏔️" },
  { name: "Scosglen",        emoji: "🌲" },
  { name: "Dry Steppes",     emoji: "🏜️" },
  { name: "Kehjistan",       emoji: "🔥" },
  { name: "Hawezar",         emoji: "🐍" },
];

function getHelltideStatus() {
  const now     = Date.now();
  const elapsed = now - HELLTIDE_EPOCH_UTC;

  if (elapsed < 0) {
    return {
      zone: HELLTIDE_ZONES[0],
      cycleIndex: 0,
      isActive: false,
      secondsUntil: Math.floor(-elapsed / 1000),
      secondsLeft: 0,
      endsAt: null,
      nextAt: new Date(HELLTIDE_EPOCH_UTC),
    };
  }

  const cycleIndex = Math.floor(elapsed / HELLTIDE_CYCLE_MS);
  const cycleStart = HELLTIDE_EPOCH_UTC + cycleIndex * HELLTIDE_CYCLE_MS;
  const activeEnd  = cycleStart + HELLTIDE_ACTIVE_MS;
  const cycleEnd   = cycleStart + HELLTIDE_CYCLE_MS;
  const zoneIndex  = cycleIndex % HELLTIDE_ZONES.length;
  const isActive   = now < activeEnd;

  if (isActive) {
    return {
      zone: HELLTIDE_ZONES[zoneIndex],
      cycleIndex,
      isActive: true,
      secondsUntil: 0,
      secondsLeft: Math.max(0, Math.floor((activeEnd - now) / 1000)),
      endsAt: new Date(activeEnd),
      nextAt: new Date(cycleEnd),
    };
  } else {
    const nextZoneIndex = (cycleIndex + 1) % HELLTIDE_ZONES.length;
    return {
      zone: HELLTIDE_ZONES[nextZoneIndex],
      cycleIndex: cycleIndex + 1,
      isActive: false,
      secondsUntil: Math.max(0, Math.floor((cycleEnd - now) / 1000)),
      secondsLeft: 0,
      endsAt: null,
      nextAt: new Date(cycleEnd),
    };
  }
}

export { getHelltideStatus, HELLTIDE_ZONES };
