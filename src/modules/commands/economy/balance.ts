import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { GetMoney } from "../../services/DB.ts";

export default <Command>{
  name: "balance",
  aliases: ["bal", "saldo"],
  execute: function (message: Message, ...args: string[]) {
    let user = args[0];

    if (user == undefined) {
      const embed = new EmbedBuilder().setTitle("Twoje saldo");

      const money = GetMoney(message.author.id);

      embed.setFields([
        {
          name: "Portfel",
          value: money.wallet.toString() + " <:tux:1497243532942114977>",
          inline: true,
        },
        {
          name: "Bank",
          value: money.bank.toString() + " <:tux:1497243532942114977>",
          inline: true,
        },
        {
          name: "Razem",
          value:
            (money.wallet + money.bank).toString() +
            " <:tux:1497243532942114977>",
          inline: true,
        },
      ]);

      return message.reply({ embeds: [embed] });
    }

    const match = user.match(/^<@!?(\d+)>$/);

    if (match) {
      user = match[1];
    }

    const embed = new EmbedBuilder().setTitle(
      "Saldo użytkownika " + message.guild?.members.cache.get(user)?.user.tag,
    );

    const money = GetMoney(user);

    embed.setFields([
      {
        name: "Portfel",
        value: money.wallet.toString() + " <:tux:1497243532942114977>",
        inline: true,
      },
      {
        name: "Bank",
        value: money.bank.toString() + " <:tux:1497243532942114977>",
        inline: true,
      },
      {
        name: "Razem",
        value:
          (money.wallet + money.bank).toString() +
          " <:tux:1497243532942114977>",
        inline: true,
      },
    ]);

    message.reply({ embeds: [embed] });
  },
};
