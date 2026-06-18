import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import economyItems from "../../../core/registry/economyItem.ts";
import { AddMoney2Wallet, BuyItem, GetMoney } from "../../services/DB.ts";

export default <Command>{
  name: "buy",
  aliases: ["kup"],
  description: "Kupuje podany przedmiot",
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1)
      return message.reply("Za mało argumentów! proszę podać ID przedmiotu");

    const item = economyItems.find((i) => i.id == args[0]);

    if (!item) return message.reply("Nie znaleziono przedmiotu!");

    if (item.cost > GetMoney(message.author.id).wallet)
      return message.reply("Nie stać cię na ten przedmiot!");

    if (item.saveToInventory) {
    }
    if (item.onBuy) item.onBuy(message.member!);

    BuyItem(message.author.id, item.id);

    AddMoney2Wallet(message.author.id, -item.cost, "other");

    const embed = new EmbedBuilder()
      .setTimestamp()
      .setTitle("Sklep")
      .setDescription(
        `Gratulacje! zakupiłeś właśnie przedmiot o nazwie \`${item.name}\`, gratulacje!`,
      );

    message.reply({ embeds: [embed] });
  },
};
