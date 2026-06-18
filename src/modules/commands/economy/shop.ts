import { EmbedBuilder, Message } from "discord.js";
import Command from "../../../core/types/Command.ts";
import config from "../../../config/bot.ts";
import EconomyItem from "../../../core/types/EconomyItem.ts";
import economyItems from "../../../core/registry/economyItem.ts";

export function itemsToEmbed(
  items: EconomyItem[],
  page: number = 0,
): EmbedBuilder {
  const totalPages = Math.max(
    1,
    Math.ceil(items.length / config.commandsPerHelpPage),
  );

  // zabezpieczenie przed złym numerem strony
  const safePage = Math.min(Math.max(page, 0), totalPages - 1);

  const start = safePage * config.commandsPerHelpPage;
  const end = start + config.commandsPerHelpPage;

  const pageItems = items.slice(start, end);

  const embed = new EmbedBuilder()
    .setTitle("Sklep")
    .setDescription("Dostępne przedmioty do kupienia")
    .setFooter({
      text: `Strona ${safePage + 1}/${totalPages}`,
    })
    .setTimestamp();

  for (const item of pageItems) {
    embed.addFields({
      name: `${item.name}`,
      value:
        `**ID:** ${item.id}\n` +
        `**Opis:** ${item.description}\n` +
        `**Cena:** ${item.cost}`,
      inline: false,
    });
  }

  return embed;
}

export default <Command>{
  name: "shop",
  aliases: ["store", "sklep"],
  description: "Wyświetla przedmioty które można kupić",
  execute: async function (message: Message, ...args: string[]) {
    if (args.length < 1)
      message.reply({ embeds: [itemsToEmbed(economyItems)] });
    else {
      let page = Number(args[0]);
      if (isNaN(page)) page = 0;
      message.reply({ embeds: [itemsToEmbed(economyItems, page)] });
    }
  },
};
