import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { AddMoney2Bank, AddMoney2Wallet } from "../../services/DB.ts";

export default <Command>{
  name: "ecoadd",
  aliases: ["addeco"],
  description:
    "Magicznym sposobem tworzy pieniądze z niczego i daje użytkownikowi",
  allowedPerms: ["ModerateMembers", "Administrator"],
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 2) {
      return message.reply(
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo ecoadd <użytkownik> <kwota> [wallet/bank]`",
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
        "Niepoprawna składnia! Poprawna składnia wygląda tak: `sudo ecoadd <użytkownik> <kwota> [wallet/bank]`",
      );
    }

    const embed = new EmbedBuilder()
      .setTitle("Czarowanie pieniędzy")
      .setDescription(
        `Wyczarowałeś właśnie ${money} <:tux:1497243532942114977> i dałeś użytkownikowi <@${user}>`,
      );

    if (args[2] == "bank") AddMoney2Bank(user, money, "other");
    else if (args[2] == "wallet" || args[2] == undefined)
      AddMoney2Wallet(user, money, "other");

    message.reply({ embeds: [embed] });
  },
};
