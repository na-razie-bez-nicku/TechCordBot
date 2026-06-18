import * as fs from "node:fs";

import { Client } from "discord.js";
import EconomyItem from "../types/EconomyItem.ts";

import economyItemsRegistry from "../registry/economyItem.ts";

export default function LoadEconomyItems(client: Client) {
  const path = import.meta.dirname + "/../../modules/economyItems";

  const items = fs.readdirSync(path).filter((file) => file.endsWith(".ts"));

  items.forEach(async (item) => {
    console.log(`[ECONOMY] Found "${item}" file!`);
    const Item = (await import(`${path}/${item}?t=${Date.now()}`))
      .default as EconomyItem;
    console.log(`[ECONOMY] Loading ${Item.id} event!`);

    economyItemsRegistry.push(Item);

    console.log(`[ECONOMY] Loaded ${Item.id} event!`);
  });
}
