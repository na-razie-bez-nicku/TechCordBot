import { Embed, EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import { GetInventory } from "../../services/DB.ts";
import economyItems from "../../../core/registry/economyItem.ts";

export default <Command>{
  name: "inventory",
  aliases: ["inv", "ekwipunek", "items", "comam"],
  description: "Pokazuje wszystkie rzeczy które masz",
  execute: function (message: Message, ...args: string[]) {
    const inv = GetInventory(message.author.id);

    const invStacked = new Map<string, number>();

    for (const item of inv) {
      const i = invStacked.get(item[0]);

      if (i != undefined) invStacked.set(item[0], i + 1);
      else invStacked.set(item[0], 1);
    }

    const embed = new EmbedBuilder()
      .setTimestamp()
      .setTitle("Ekwipunek")
      .setDescription("Oto przedmioty które posiadasz");

    for (const item of invStacked) {
      const i = economyItems.find((i) => i.id == item[0]);
      if (i) embed.addFields({ name: i.name, value: `Ilość: ${item[1]}` });
    }

    message.reply({ embeds: [embed] });
  },
};
