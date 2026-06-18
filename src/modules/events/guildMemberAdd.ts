import { Client, Events, GuildMember } from "discord.js";
import Event from "../../core/types/Event.ts";
import config from "../../config/bot.ts";
import { CreateUser, GetXP } from "../services/DB.ts";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";

GlobalFonts.registerFromPath(
  "/usr/share/fonts/ttf-dejavu/DejaVuSans.ttf",
  "DejaVu"
);

export default <Event>{
  eventName: Events.GuildMemberAdd,
  once: false,
  event: async function (member: GuildMember) {
    CreateUser(member.id);

    const channel = await member.guild.channels.fetch(
      config.channels.lobbyChannel,
    );

    const canvas = createCanvas(1280, 720);
    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 1280, 720);

    gradient.addColorStop(0, "#3B82F6");
    gradient.addColorStop(0.4, "#334155");
    gradient.addColorStop(0.6, "#334155");
    gradient.addColorStop(1, "#60A5FA");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1280, 720);

    const img = await loadImage(
      member.user.displayAvatarURL({ size: 512 })
    );

    ctx.save();

    ctx.beginPath();
    ctx.arc(640, 300, 192, 0, 2 * Math.PI);
    ctx.clip();

    ctx.drawImage(img, 640 - 192, 300 - 192, 384, 384);

    ctx.restore();

    ctx.beginPath();
    ctx.arc(640, 300, 192, 0, 2 * Math.PI);
    ctx.lineWidth = 10;
    ctx.strokeStyle = "white";
    ctx.stroke();

    ctx.lineWidth = 1;

    ctx.font = "50px DejaVu";
    ctx.fillStyle = "white";

    const measure = ctx.measureText("Witamy");

    ctx.fillText("Witamy", 640 - measure.width / 2, 550);

    ctx.font = "40px DejaVu";
    ctx.fillStyle = "white";

    const measureTag = ctx.measureText(member.user.tag);

    ctx.fillText(member.user.tag, 640 - measureTag.width / 2, 600);

    if (channel)
      await channel.send({
        files: [
          {
            attachment: canvas.toBuffer("image/png"),
            name: "image.png",
          },
        ],
      });
  },
};

