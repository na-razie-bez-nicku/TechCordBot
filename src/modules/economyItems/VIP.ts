import EconomyItem from "../../core/types/EconomyItem.ts";
import config from "../../config/bot.ts";
import { Message } from "discord.js";
import { UseItem } from "../services/DB.ts";

export default <EconomyItem>{
  cost: 10000,
  description: "Ranga VIP (daje różne korzyści)",
  id: "vip",
  name: "VIP",
  saveToInventory: true,
  async onUse(message: Message) {
    if (
      (await message.guild?.roles.fetch(config.roles.vip))?.members.get(
        message.author.id,
      )
    )
      return message.reply("Już masz rangę VIP!");

    if (!UseItem(message.author.id, this.id))
      return message.reply("Nie posiadasz tego przedmiotu!");

    await message.member!.roles.add(config.roles.vip);

    await message.reply("Gratulacje! Teraz posiadasz rangę VIP");
  },
};
