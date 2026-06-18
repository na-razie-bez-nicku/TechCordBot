import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import {
  AddMoney2Bank,
  AddMoney2Wallet,
  GetMoney,
  SetMoney,
} from "../../services/DB.ts";

export default <Command>{
  name: "withdraw",
  aliases: ["with", "wyplac"],
  description: "Wypłaca podaną kwotę (lub wszystko) z banku",
  execute: function (message: Message, ...args: string[]) {
    const embed = new EmbedBuilder().setTitle("Wypłacanie z banku");

    if (args.length < 1) {
      return message.reply(
        "Błąd! Nie podano ilości! Proszę podać ilość lub `all`.",
      );
    }

    const money = GetMoney(message.author.id).bank;

    if (args[0] == "all") {
      AddMoney2Wallet(message.author.id, money, "other");
      SetMoney(message.author.id, 0, "bank");
      embed.setDescription(
        `Wypłaciłeś właśnie ${money} <:tux:1497243532942114977> z banku`,
      );
    } else {
      const toWith = Number(args[0]);

      if(toWith < 0)
        return message.reply("Błąd! Proszę podać liczbę dodatnią!");

      if (toWith > money)
        embed
          .setColor("Red")
          .setDescription(
            `Nie masz tyle pieniędzy! Próbujesz właśnie wpłacić ${toWith} <:tux:1497243532942114977> gdy masz tylko ${money} <:tux:1497243532942114977>!`,
          );
      else {
        AddMoney2Wallet(message.author.id, toWith, "other");
        AddMoney2Bank(message.author.id, -toWith, "other");
        embed.setDescription(
          `Wpłaciłeś właśnie ${toWith} <:tux:1497243532942114977> do banku`,
        );
      }
    }

    message.reply({ embeds: [embed] });
  },
};
