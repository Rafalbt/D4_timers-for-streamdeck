import { createCanvas } from "@napi-rs/canvas";

const SIZE = 144;

const COLORS = {
  bgBoss:      "#1a0a00",
  bgHelltide:  "#0d0010",
  bgActive:    "#3d0000",
  accent:      "#c8932a",
  helltideRed: "#cc2200",
  activeGreen: "#22cc44",
  text:        "#f0e0c0",
  textDim:     "#887766",
  white:       "#ffffff",
};

function drawBossButton({ boss, isActive, secondsUntil, secondsLeft, formatFn }) {
  const canvas = createCanvas(SIZE, SIZE);
  const ctx    = canvas.getContext("2d");

  ctx.fillStyle = isActive ? COLORS.bgActive : COLORS.bgBoss;
  ctx.fillRect(0, 0, SIZE, SIZE);

  ctx.strokeStyle = isActive ? COLORS.helltideRed : COLORS.accent;
  ctx.lineWidth   = 3;
  ctx.strokeRect(3, 3, SIZE - 6, SIZE - 6);

  ctx.font      = "38px serif";
  ctx.textAlign = "center";
  ctx.fillText(boss.emoji, SIZE / 2, 32);

  ctx.font      = "bold 15px sans-serif";
  ctx.fillStyle = COLORS.accent;
  ctx.fillText(boss.name, SIZE / 2, 52);

  // Status
  if (isActive) {
    ctx.font      = "bold 13px sans-serif";
    ctx.fillStyle = COLORS.activeGreen;
    ctx.fillText("⚔ ACTIVE", SIZE / 2, 72);

    ctx.font      = "bold 32px sans-serif";
    ctx.fillStyle = COLORS.white;
    ctx.fillText(formatFn(secondsLeft), SIZE / 2, 108);
  } else {
    ctx.font      = "11px sans-serif";
    ctx.fillStyle = COLORS.textDim;
    ctx.fillText("in", SIZE / 2, 72);

    ctx.font      = "bold 32px sans-serif";
    ctx.fillStyle = COLORS.text;
    ctx.fillText(formatFn(secondsUntil), SIZE / 2, 108);

    ctx.font      = "10px sans-serif";
    ctx.fillStyle = COLORS.textDim;
    ctx.fillText(boss.zone.split("(")[0].trim(), SIZE / 2, 128);
  }

  return canvas.toDataURL("image/png").replace(/^data:image\/png;base64,/, "");
}

function drawHelltideButton({ zone, isActive, secondsUntil, secondsLeft, formatFn }) {
  const canvas = createCanvas(SIZE, SIZE);
  const ctx    = canvas.getContext("2d");

  ctx.fillStyle = isActive ? "#200000" : COLORS.bgHelltide;
  ctx.fillRect(0, 0, SIZE, SIZE);

  ctx.strokeStyle = isActive ? COLORS.helltideRed : "#660033";
  ctx.lineWidth   = 3;
  ctx.strokeRect(3, 3, SIZE - 6, SIZE - 6);

  ctx.font      = "34px serif";
  ctx.textAlign = "center";
  ctx.fillText(isActive ? "🔥" : zone.emoji, SIZE / 2, 30);

  ctx.font      = "bold 14px sans-serif";
  ctx.fillStyle = isActive ? "#ff4422" : "#aa3333";
  ctx.fillText("HELLTIDE", SIZE / 2, 50);

  ctx.font      = "10px sans-serif";
  ctx.fillStyle = COLORS.textDim;
  const zoneName = zone.name.length > 14 ? zone.name.substring(0, 13) + "…" : zone.name;
  ctx.fillText(zoneName, SIZE / 2, 66);

  if (isActive) {
    ctx.font      = "bold 12px sans-serif";
    ctx.fillStyle = COLORS.activeGreen;
    ctx.fillText("ACTIVE", SIZE / 2, 84);

    ctx.font      = "bold 32px sans-serif";
    ctx.fillStyle = COLORS.white;
    ctx.fillText(formatFn(secondsLeft), SIZE / 2, 118);
  } else {
    ctx.font      = "10px sans-serif";
    ctx.fillStyle = COLORS.textDim;
    ctx.fillText("in", SIZE / 2, 84);

    ctx.font      = "bold 32px sans-serif";
    ctx.fillStyle = COLORS.text;
    ctx.fillText(formatFn(secondsUntil), SIZE / 2, 118);
  }

  return canvas.toDataURL("image/png").replace(/^data:image\/png;base64,/, "");
}

export { drawBossButton, drawHelltideButton };
