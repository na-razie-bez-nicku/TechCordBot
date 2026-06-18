import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import economyItems from "../../../core/registry/economyItem.ts";
import { AddMoney2Wallet, GiveItem } from "../../services/DB.ts";

export default <Command>{
  name: "give",
  aliases: ["daj"],
  description: "Oddaje komuś podany przedmiot **z twojego ekwipunku**",
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 2)
      return message.reply(
        "Za mało argumentów! Poprawna składnia wygląda tak: `sudo give <id przedmiotu> <użytkownik>",
      );

    const item = economyItems.find((i) => i.id == args[0]);

    if (!item) return message.reply("Nie znaleziono przedmiotu!");

    let user = args[1];

    const match = user.match(/^<@!?(\d+)>$/);

    if (match) {
      user = match[1];
    }

    GiveItem(message.author.id, user, item.id);

    const embed = new EmbedBuilder()
      .setTimestamp()
      .setTitle("Oddawanie")
      .setDescription(
        `Dałeś właśnie użytkownikowi <@${user}> przedmiot o nazwie \`${item.name}\`. Pewnie się ucieszy!`,
      );

    message.reply({ embeds: [embed] });
  },
};
