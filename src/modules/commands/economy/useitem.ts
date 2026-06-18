import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import economyItems from "../../../core/registry/economyItem.ts";
import { AddMoney2Wallet, GetMoney, UseItem } from "../../services/DB.ts";

export default <Command>{
  name: "useitem",
  aliases: ["use", "uzyj"],
  description: "Używa podany przedmiot",
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1)
      return message.reply("Za mało argumentów! proszę podać ID przedmiotu");

    const item = economyItems.find((i) => i.id == args[0]);

    if (!item) return message.reply("Nie znaleziono przedmiotu!");

    if (item.onUse) {
      item.onUse(message);
    }
  },
};
