import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { GetTopMoney } from "../../services/DB.ts";
import { levelToXp, xpToLevel } from "../../../core/utils/calcLevel.ts";
import config from "../../../config/bot.ts";

export default <Command> {
  name: "topmoney",
  aliases: ["topeco", "ecotop", "moneytop"],
  description: "Wysyła topkę poziomów",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder()
      .setColor("Green")
      .setTitle("Topka ekonomii");

    const top = GetTopMoney(Number(args[0] ?? 1));

    for (const u of top) {
      embed.addFields({
        name: message.guild?.members.cache.get(u[0])?.user.tag ??
          "Nieznany użytkownik",
        value: `${u[1] + u[2]} <:tux:1497243532942114977>`,
      });
    }

    message.reply({ embeds: [embed] });
  },
};
