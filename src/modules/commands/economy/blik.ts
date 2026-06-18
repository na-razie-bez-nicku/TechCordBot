import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Bank, AddMoney2Wallet, GetMoney } from "../../services/DB.ts";
import config from "../../../config/bot.ts";

export default <Command> {
  name: "blik",
  aliases: ["przelew"],
  description: "Płaci użytkownikowi przelewem na telefon Blik (inaczej - z banku na bank)",
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 2) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo blik <użytkownik> <kwota>`",
      );
    }

    let user = args[0];

    const match = user.match(/^<@!?(\d+)>$/);

    if (match) {
      user = match[1];
    }

    const money = Number(args[1]);
    if (isNaN(money)) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo blik <użytkownik> <kwota>`",
      );
    }

    if(money < 0) {
      return message.reply(
        "Błąd! Proszę podać liczbę dodatnią!"
      )
    }

    const embed = new EmbedBuilder().setTitle("Przelew na telefon Blik")
      .setDescription(
        `Przelałeś właśnie ${money} <:tux:1497243532942114977> użytkownikowi <@${user}>`,
      );

    if (GetMoney(message.author.id).bank < money) {
      return message.reply("Nie masz tyle pieniędzy w banku!");
    }

    AddMoney2Bank(user, money, "other");
    AddMoney2Bank(message.author.id, -money, "other");

    message.reply({ embeds: [embed] });
  },
};
