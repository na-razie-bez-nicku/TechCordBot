import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import {
  AddMoney2Bank,
  AddMoney2Wallet,
  GetMoney,
  SetMoney,
} from "../../services/DB.ts";

export default <Command>{
  name: "deposit",
  aliases: ["dep", "wplac"],
  description: "Wpłaca podaną kwotę (lub wszystko) do banku",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder().setTitle("Wpłacanie do banku");

    if (args.length < 1) {
      return message.reply(
        "Błąd! Nie podano ilości! Proszę podać ilość lub `all`.",
      );
    }

    const money = GetMoney(message.author.id).wallet;

    if (args[0] == "all") {
      AddMoney2Bank(message.author.id, money, "other");
      SetMoney(message.author.id, 0, "wallet");
      embed.setDescription(
        `Wpłaciłeś właśnie ${money} <:tux:1497243532942114977> do banku`,
      );
    } else {
      const toDep = Number(args[0]);

      if (toDep < 0)
        return message.reply("Błąd! Proszę podać liczbę dodatnią!");

      if (toDep > money)
        embed
          .setColor("Red")
          .setDescription(
            `Nie masz tyle pieniędzy! Próbujesz właśnie wpłacić ${toDep} <:tux:1497243532942114977> gdy masz tylko ${money} <:tux:1497243532942114977>!`,
          );
      else {
        AddMoney2Bank(message.author.id, toDep, "other");
        AddMoney2Wallet(message.author.id, -toDep, "other");
        embed.setDescription(
          `Wpłaciłeś właśnie ${toDep} <:tux:1497243532942114977> do banku`,
        );
      }
    }

    message.reply({ embeds: [embed] });
  },
};
