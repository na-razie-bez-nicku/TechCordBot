import { createCanvas } from "@napi-rs/canvas";

export function generateCaptcha(text: string) {
  const canvas = createCanvas(200, 80);
  const ctx = canvas.getContext("2d");

  // tło
  ctx.fillStyle = "#2b2d31";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // tekst
  ctx.font = "bold 36px Sans";
  ctx.fillStyle = "white";

  // lekkie „rozmazanie/chaos”
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `rgba(255,255,255,0.1)`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * 200, Math.random() * 80);
    ctx.lineTo(Math.random() * 200, Math.random() * 80);
    ctx.stroke();
  }

  ctx.fillText(text, 40, 50);

  return canvas.toBuffer("image/png");
}

export function randomCaptcha(length = 5) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";

  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }

  return out;
}
