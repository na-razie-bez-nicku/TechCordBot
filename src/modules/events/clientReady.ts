import { Client, Events } from "discord.js";
import Event from "../../core/types/Event.ts";
import config from "../../config/bot.ts";
import { CreateUser } from "../services/DB.ts";
import { createCanvas, Image, loadImage } from "@napi-rs/canvas";
import fs from "node:fs";

export default <Event>{
  eventName: Events.ClientReady,
  once: true,
  event: async function (client: Client<true>) {
    console.log(`Logged in as ${client.user.tag}!`);

    const guild = await client.guilds.fetch(config.guild);

    const members = await guild.members.fetch({ limit: 10000 });

    for (let index = 0; index < members.size; index++) {
      const member = members.at(index);

      if (member) {
        if (member?.user.bot) continue;
        CreateUser(member.id);
      }
    }

    setInterval(async () => {
      const memberCounter = await guild.channels.fetch(
        config.channels.memberCounter,
      );

      if (memberCounter) {
        const memberCount = (await guild.members.fetch()).filter(
          (member) => !member.user.bot,
        ).size;
        memberCounter.setName(`👤︙Człokowie: ${memberCount}`);
      }

      const bansCounter = await guild.channels.fetch(
        config.channels.banCounter,
      );

      if (bansCounter) {
        const banCount = (await guild.bans.fetch()).size;
        bansCounter.setName(`⛔︙Bany: ${banCount}`);
      }
    }, 60000);
  },
};
