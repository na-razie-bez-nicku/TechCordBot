import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Bank, AddMoney2Wallet, GetMoney } from "../../services/DB.ts";
import config from "../../../config/bot.ts";

export default <Command>{
  name: "pay",
  aliases: ["zapłać"],
  description: "Płaci użytkownikowi gotówką",
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 2) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo pay <użytkownik> <kwota>`",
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
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo pay <użytkownik> <kwota>`",
      );
    }

    if (money < 0) return message.reply("Błąd! Proszę podać liczbę dodatnią!");

    const embed = new EmbedBuilder()
      .setTitle("Płacenie")
      .setDescription(
        `Przelałeś właśnie ${money} <:tux:1497243532942114977> użytkownikowi <@${user}>`,
      );

    if (GetMoney(message.author.id).wallet < money) {
      return message.reply("Nie masz tyle pieniędzy w banku!");
    }

    AddMoney2Wallet(user, money, "other");
    AddMoney2Wallet(message.author.id, -money, "other");

    message.reply({ embeds: [embed] });
  },
};
