import { action, SingletonAction } from "@elgato/streamdeck";
import { getWorldBossStatus, formatCountdown, invalidateBossCache } from "../worldBoss.js";
import { drawBossButton } from "../renderer.js";

@action({ UUID: "com.d4tracker.plugin.worldboss" })
export class WorldBossAction extends SingletonAction {
  #interval = null;

  async onWillAppear(ev) {
    await this.#refresh(ev.action);
    this.#interval = setInterval(() => this.#refresh(ev.action), 1_000);
  }

  async onWillDisappear() {
    if (this.#interval) {
      clearInterval(this.#interval);
      this.#interval = null;
    }
  }

  async onKeyDown(ev) {
    invalidateBossCache();
    const status = await getWorldBossStatus();
    const { boss, isActive, secondsUntil, secondsLeft, spawnAt } = status;

    if (isActive) {
      await ev.action.setTitle(
        `${boss.emoji} ACTIVE\n${boss.name}\n${formatCountdown(secondsLeft)} left`
      );
    } else {
      const timeStr = spawnAt.toLocaleTimeString("pl-PL", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Warsaw",
      });
      await ev.action.setTitle(
        `${boss.emoji} za ${formatCountdown(secondsUntil)}\n${boss.name}\n${timeStr}`
      );
    }

    // Wróć do obrazu po 5 sekundach
    setTimeout(() => this.#refresh(ev.action), 5_000);
  }

  async #refresh(action) {
    try {
      const status = await getWorldBossStatus();
      const img = drawBossButton({ ...status, formatFn: formatCountdown });
      await action.setImage(`data:image/png;base64,${img}`);
      // Wyczyść title (używamy własnego obrazu)
      await action.setTitle("");
    } catch (err) {
      console.error("WorldBoss refresh error:", err);
      await action.setTitle("❌ Error");
    }
  }
}
