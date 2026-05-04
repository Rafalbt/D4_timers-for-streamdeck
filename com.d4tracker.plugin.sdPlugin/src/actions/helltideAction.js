import { action, SingletonAction } from "@elgato/streamdeck";
import { getHelltideStatus } from "../helltide.js";
import { drawHelltideButton } from "../renderer.js";
import { formatCountdown } from "../worldBoss.js";

@action({ UUID: "com.d4tracker.plugin.helltide" })
export class HelltideAction extends SingletonAction {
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
    const status = getHelltideStatus();
    const { zone, isActive, secondsUntil, secondsLeft, nextAt } = status;

    if (isActive) {
      await ev.action.setTitle(
        `🔥 HELLTIDE\n${zone.emoji} ${zone.name}\nends in: ${formatCountdown(secondsLeft)}`
      );
    } else {
      const timeStr = nextAt.toLocaleTimeString("pl-PL", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Warsaw",
      });
      await ev.action.setTitle(
        `🔥 in ${formatCountdown(secondsUntil)}\n${zone.emoji} ${zone.name}\n${timeStr}`
      );
    }

    setTimeout(() => this.#refresh(ev.action), 5_000);
  }

  async #refresh(action) {
    try {
      const status = getHelltideStatus();
      const img = drawHelltideButton({ ...status, formatFn: formatCountdown });
      await action.setImage(`data:image/png;base64,${img}`);
      await action.setTitle("");
    } catch (err) {
      console.error("Helltide refresh error:", err);
      await action.setTitle("❌ Error");
    }
  }
}
