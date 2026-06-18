import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { GetXP } from "../../services/DB.ts";
import { levelToXp, xpToLevel } from "../../../core/utils/calcLevel.ts";
import config from "../../../config/bot.ts";

export default <Command>{
  name: "level",
  aliases: ["lvl", "rank", "xp"],
  description: "Pokazuje poziom użytkownika",
  execute: function (message: Message, ...args: string[]) {
    const XP = GetXP(message.author.id);

    const embed = new EmbedBuilder()
      .setThumbnail(message.author.avatarURL())
      .setFields([
        {
          name: "Poziom",
          value: xpToLevel(
            Number(XP),
            config.leveling.levelMultiplier,
          ).toString(),
        },
        {
          name: "Punkty XP",
          value: (
            Number(XP) -
            levelToXp(xpToLevel(Number(XP), config.leveling.levelMultiplier))
          ).toString(),
        },
        {
          name: "Wszystkie punkty XP",
          value: XP.toString(),
        },
        {
          name: "Punkty XP do następnego poziomu",
          value: (
            levelToXp(
              xpToLevel(Number(XP), config.leveling.levelMultiplier) + 1,
              config.leveling.levelMultiplier,
            ) - Number(XP)
          ).toString(),
        },
      ]).setColor("Green").setTitle("Poziom użytkownika");

    message.reply({ embeds: [embed] });

    //     message.reply(
    //       `Poziom: ${xpToLevel(Number(XP), config.leveling.levelMultiplier)}
    // Punkty XP: ${Number(XP) - levelToXp(xpToLevel(Number(XP), config.leveling.levelMultiplier))}
    // Wszystkie punkty XP: ${Number(XP)}`,
    //     );
  },
};
