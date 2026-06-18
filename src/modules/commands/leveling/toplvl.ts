import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { GetTopXP } from "../../services/DB.ts";
import { levelToXp, xpToLevel } from "../../../core/utils/calcLevel.ts";
import config from "../../../config/bot.ts";

export default <Command>{
  name: "toplvl",
  aliases: ["top", "leader", "leaderboard"],
  description: "Wysyła topkę poziomów",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder()
      .setColor("Green")
      .setTitle("Topka poziomów");

    const top = GetTopXP(Number(args[0] ?? 1));

    for (const u of top) {
      embed.addFields({
        name:
          message.guild?.members.cache.get(u[0])?.user.tag ??
          "Nieznany użytkownik",
        value: `Poziom: ${xpToLevel(
          Number(u[1]),
          config.leveling.levelMultiplier,
        ).toString()}; XP: ${
          Number(u[1]) -
          levelToXp(xpToLevel(Number(u[1]), config.leveling.levelMultiplier))
        }`,
      });
    }

    message.reply({ embeds: [embed] });
  },
};
